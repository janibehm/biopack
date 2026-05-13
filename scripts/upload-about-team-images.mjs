import fs from 'node:fs'
import path from 'node:path'

const env = fs.readFileSync('.env.local', 'utf8')
const get = (k) => env.match(new RegExp(`${k}="([^"]+)"`))[1]

const projectId = get('NEXT_PUBLIC_SANITY_PROJECT_ID')
const dataset = get('NEXT_PUBLIC_SANITY_DATASET')
const token = get('SANITY_API_WRITE_TOKEN')
const apiVersion = '2025-09-25'

const baseUrl = `https://${projectId}.api.sanity.io/v${apiVersion}`
const videosDir = 'c:/Users/teo_t/Desktop/videos'

// label (in Sanity) → filename
const labelToFile = {
  'The greens': 'coffee_greens.jpg',
  'The drum': 'coffee_drum.jpg',
  'The cupping bar': 'coffe_cupping.jpg',
  'The bag': 'bagging.jpg',
}

async function gql(query, params = {}) {
  const url = new URL(`${baseUrl}/data/query/${dataset}`)
  url.searchParams.set('query', query)
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(`$${k}`, JSON.stringify(v))
  }
  const res = await fetch(url, {headers: {Authorization: `Bearer ${token}`}})
  if (!res.ok) throw new Error(`Query failed: ${res.status} ${await res.text()}`)
  return (await res.json()).result
}

async function uploadImage(filename) {
  const filePath = path.join(videosDir, filename)
  const stat = fs.statSync(filePath)
  console.log(`Uploading ${filename} (${(stat.size / 1024 / 1024).toFixed(2)} MB)…`)
  const res = await fetch(
    `${baseUrl}/assets/images/${dataset}?filename=${encodeURIComponent(filename)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'image/jpeg',
      },
      body: fs.createReadStream(filePath),
      duplex: 'half',
    },
  )
  if (!res.ok) throw new Error(`Upload failed for ${filename}: ${res.status} ${await res.text()}`)
  const data = await res.json()
  console.log(`  → ${data.document._id}`)
  return data.document._id
}

// 1. Find about page + team block
const page = await gql(
  `*[_type=="page" && slug.current=="about"][0]{_id, "block": pageBuilder[_type=="aboutRoasteryTeamBlock"][0]{_key, members[]{_key, label, name}}}`,
)
if (!page) throw new Error('About page not found')
if (!page.block) throw new Error('aboutRoasteryTeamBlock not found on About page')

const pageId = page._id
const blockKey = page.block._key
const members = page.block.members || []

console.log(`Page: ${pageId}`)
console.log(`Block: ${blockKey}`)
console.log(`Members:`, members.map((m) => `${m.label || m.name} [${m._key}]`).join(', '))

// 2. Upload each image keyed by member._key
const memberToAsset = {}
for (const member of members) {
  const filename = labelToFile[member.label] || labelToFile[member.name]
  if (!filename) {
    console.warn(`No image mapped for member "${member.label || member.name}"`)
    continue
  }
  memberToAsset[member._key] = {
    assetId: await uploadImage(filename),
    alt: member.label || member.name || '',
  }
}

// 3. Patch each member's image field
const setPatch = {}
for (const [memberKey, {assetId, alt}] of Object.entries(memberToAsset)) {
  setPatch[`pageBuilder[_key=="${blockKey}"].members[_key=="${memberKey}"].image`] = {
    _type: 'image',
    asset: {_type: 'reference', _ref: assetId},
    alt,
  }
}

console.log('\nPatching about page…')
const mutationRes = await fetch(`${baseUrl}/data/mutate/${dataset}`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({mutations: [{patch: {id: pageId, set: setPatch}}]}),
})

const mutationData = await mutationRes.json()
if (!mutationRes.ok) {
  console.error('Mutation failed:', JSON.stringify(mutationData, null, 2))
  process.exit(1)
}
console.log('Done:', JSON.stringify(mutationData.results, null, 2))
