import fs from 'node:fs'
import path from 'node:path'

const env = fs.readFileSync('.env.local', 'utf8')
const get = (k) => env.match(new RegExp(`${k}="([^"]+)"`))[1]

const projectId = get('NEXT_PUBLIC_SANITY_PROJECT_ID')
const dataset = get('NEXT_PUBLIC_SANITY_DATASET')
const token = get('SANITY_API_WRITE_TOKEN')
const apiVersion = '2025-09-25'
const pageId = '2865af02-1c6a-4aad-b48e-53fa17ddf951'

const baseUrl = `https://${projectId}.api.sanity.io/v${apiVersion}`

async function uploadVideo(filename) {
  const filePath = path.join('videos', filename)
  const stat = fs.statSync(filePath)
  console.log(`Uploading ${filename} (${(stat.size / 1024 / 1024).toFixed(2)} MB)…`)
  const stream = fs.createReadStream(filePath)
  const res = await fetch(
    `${baseUrl}/assets/files/${dataset}?filename=${encodeURIComponent(filename)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'video/mp4',
      },
      body: stream,
      duplex: 'half',
    },
  )
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Upload failed for ${filename}: ${res.status} ${text}`)
  }
  const data = await res.json()
  console.log(`  → ${data.document._id}`)
  return data.document._id
}

const assignments = [
  {file: 'espresso_machine_pouring.mp4', slot: 'hero'},
  {file: 'pouring_regular_coffee.mp4', slot: 'card041'},
  {file: 'rotating_coffee_roaster.mp4', slot: 'card042'},
  {file: 'espresso_machine2.mp4', slot: 'card043'},
]

const assetIds = {}
for (const a of assignments) {
  assetIds[a.slot] = await uploadVideo(a.file)
}

function videoValue(assetId) {
  return {
    _type: 'file',
    asset: {_type: 'reference', _ref: assetId},
    autoplay: true,
    muted: true,
    loop: true,
    showControls: false,
  }
}

const patches = [
  {
    set: {
      'pageBuilder[_key=="homeHeroBlock"].video': videoValue(assetIds.hero),
    },
  },
  {
    set: {
      'pageBuilder[_key=="applicationsGlanceBlock"].cards[_key=="app01"].video':
        videoValue(assetIds.card041),
      'pageBuilder[_key=="applicationsGlanceBlock"].cards[_key=="app02"].video':
        videoValue(assetIds.card042),
      'pageBuilder[_key=="applicationsGlanceBlock"].cards[_key=="app03"].video':
        videoValue(assetIds.card043),
    },
  },
]

const mutations = patches.map((p) => ({patch: {id: pageId, ...p}}))

console.log('\nPatching home page…')
const mutationRes = await fetch(`${baseUrl}/data/mutate/${dataset}`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({mutations}),
})

const mutationData = await mutationRes.json()
if (!mutationRes.ok) {
  console.error('Mutation failed:', JSON.stringify(mutationData, null, 2))
  process.exit(1)
}
console.log('Mutation result:', JSON.stringify(mutationData, null, 2))
