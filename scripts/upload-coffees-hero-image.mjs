import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const env = fs.readFileSync('.env.local', 'utf8')
const get = (k) => env.match(new RegExp(`${k}="([^"]+)"`))[1]

const projectId = get('NEXT_PUBLIC_SANITY_PROJECT_ID')
const dataset = get('NEXT_PUBLIC_SANITY_DATASET')
const token = get('SANITY_API_WRITE_TOKEN')
const apiVersion = '2025-09-25'

const baseUrl = `https://${projectId}.api.sanity.io/v${apiVersion}`
const videosDir = 'c:/Users/teo_t/Desktop/videos'
const filename = 'watermark-removed-Gemini_Generated_Image_ug4b2wug4b2wug4b.png'
const filePath = path.join(videosDir, filename)

async function gql(query) {
  const url = new URL(`${baseUrl}/data/query/${dataset}`)
  url.searchParams.set('query', query)
  const res = await fetch(url, {headers: {Authorization: `Bearer ${token}`}})
  if (!res.ok) throw new Error(`Query failed: ${res.status} ${await res.text()}`)
  return (await res.json()).result
}

async function mutate(mutations) {
  const res = await fetch(`${baseUrl}/data/mutate/${dataset}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({mutations}),
  })
  const data = await res.json()
  if (!res.ok) {
    console.error('Mutation failed:', JSON.stringify(data, null, 2))
    process.exit(1)
  }
  return data
}

// 1. Find coffees page
const page = await gql(
  `*[_type=="page" && slug.current=="coffees"][0]{_id, "block": pageBuilder[_type=="coffeesHeroBlock"][0]{_key}}`,
)
if (!page) throw new Error('Coffees page not found')

const pageId = page._id
let blockKey = page.block?._key

// 2. If hero block is missing, insert one at the top of pageBuilder
if (!blockKey) {
  blockKey = `coffees-hero-${crypto.randomBytes(4).toString('hex')}`
  console.log(`No coffeesHeroBlock present — inserting one (key=${blockKey})`)
  await mutate([
    {
      patch: {
        id: pageId,
        setIfMissing: {pageBuilder: []},
      },
    },
    {
      patch: {
        id: pageId,
        insert: {
          before: 'pageBuilder[0]',
          items: [
            {
              _type: 'coffeesHeroBlock',
              _key: blockKey,
              eyebrowLeft: '04 / Coffees',
              eyebrowRight: 'A roast for the way you brew',
              heading: 'Coffees\nwe pour.',
              emphasis: 'we pour.',
              subheading:
                'From bright washed lots for your V60 to chocolatey espresso blends for the café down the street — every Meridian bag is roasted against a brewing intention. *Browse by ritual below.*',
            },
          ],
        },
      },
    },
  ])
} else {
  console.log(`Hero block already present (key=${blockKey})`)
}

console.log(`Page: ${pageId}`)
console.log(`Block: ${blockKey}`)

// 3. Upload image
const stat = fs.statSync(filePath)
console.log(`\nUploading ${filename} (${(stat.size / 1024 / 1024).toFixed(2)} MB)…`)
const uploadRes = await fetch(
  `${baseUrl}/assets/images/${dataset}?filename=${encodeURIComponent(filename)}`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'image/png',
    },
    body: fs.createReadStream(filePath),
    duplex: 'half',
  },
)
if (!uploadRes.ok) {
  console.error(`Upload failed: ${uploadRes.status} ${await uploadRes.text()}`)
  process.exit(1)
}
const {document: asset} = await uploadRes.json()
console.log(`  → ${asset._id}`)

// 4. Patch the hero block with image + decorative captions
const setPatch = {
  [`pageBuilder[_key=="${blockKey}"].image`]: {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
    alt: 'Meridian specialty coffee kraft bag with two cups of black coffee',
  },
  [`pageBuilder[_key=="${blockKey}"].mediaFilter`]: 'rich',
  [`pageBuilder[_key=="${blockKey}"].plateLabel`]: 'Plate I · 2024',
  [`pageBuilder[_key=="${blockKey}"].captionLeft`]: 'Meridian · Specialty Coffee Roasters',
  [`pageBuilder[_key=="${blockKey}"].captionRight`]: 'No. 04 · Coffees',
}

console.log('\nPatching coffees hero…')
const result = await mutate([{patch: {id: pageId, set: setPatch}}])
console.log('Done:', JSON.stringify(result.results, null, 2))
