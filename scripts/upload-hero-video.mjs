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

const filename = 'coffee_plant_wide_video.mp4'
const filePath = path.join('c:/Users/teo_t/Desktop/videos', filename)
const stat = fs.statSync(filePath)
console.log(`Uploading ${filename} (${(stat.size / 1024 / 1024).toFixed(2)} MB)…`)

const uploadRes = await fetch(
  `${baseUrl}/assets/files/${dataset}?filename=${encodeURIComponent(filename)}`,
  {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'video/mp4',
    },
    body: fs.createReadStream(filePath),
    duplex: 'half',
  },
)

if (!uploadRes.ok) {
  console.error(`Upload failed: ${uploadRes.status} ${await uploadRes.text()}`)
  process.exit(1)
}

const {document} = await uploadRes.json()
console.log(`  → ${document._id}`)

const videoValue = {
  _type: 'file',
  asset: {_type: 'reference', _ref: document._id},
  autoplay: true,
  muted: true,
  loop: true,
  showControls: false,
}

const mutations = [
  {
    patch: {
      id: pageId,
      set: {
        'pageBuilder[_key=="homeHeroBlock"].video': videoValue,
        'pageBuilder[_key=="homeHeroBlock"].eyebrowLeft': '01 / 06 · Sourced & roasted',
        'pageBuilder[_key=="homeHeroBlock"].eyebrowRight': 'Origin · No. 042',
        'pageBuilder[_key=="homeHeroBlock"].heading': 'Coffee,\nbegun on\na branch.',
        'pageBuilder[_key=="homeHeroBlock"].emphasis': 'begun on\na branch.',
        'pageBuilder[_key=="homeHeroBlock"].subheading':
          "We follow every lot from the branch you're watching to the cup in your kitchen — roasted small, tasted often, sent while it's still talking back.",
        'pageBuilder[_key=="homeHeroBlock"].materialLabel': "No. 042 · this week's release",
        'pageBuilder[_key=="homeHeroBlock"].materialCode': "1°15'N · 1,720 masl",
      },
    },
  },
]

console.log('Patching home page…')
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
console.log('Done:', JSON.stringify(mutationData.results, null, 2))
