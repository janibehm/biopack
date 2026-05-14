import {readFile} from 'node:fs/promises'

import {createClient} from '@sanity/client'

const legacyToneByType = {
  aboutCuppingCtaBlock: 'leaf',
  coffeesWholesaleSampleCtaBlock: 'pulp',
  roastingSpecSheetsCtaBlock: 'fiber',
  homeSubscriptionCtaBlock: 'leaf',
}

function parseEnvFile(source) {
  return source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && line.includes('='))
    .reduce((env, line) => {
      const separatorIndex = line.indexOf('=')
      const key = line.slice(0, separatorIndex).trim()
      const value = line.slice(separatorIndex + 1).trim().replace(/^"|"$/g, '')

      env[key] = value
      return env
    }, {})
}

function assertEnv(name, value) {
  if (!value) {
    throw new Error(`Missing required env value: ${name}`)
  }

  return value
}

async function createSanityClient() {
  try {
    const {getCliClient} = await import('sanity/cli')

    return getCliClient({apiVersion: '2025-09-25'}).withConfig({useCdn: false})
  } catch {
    const envFile = await readFile(new URL('../.env.local', import.meta.url), 'utf8')
    const env = parseEnvFile(envFile)
    const projectId = assertEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', env.NEXT_PUBLIC_SANITY_PROJECT_ID)
    const dataset = assertEnv('NEXT_PUBLIC_SANITY_DATASET', env.NEXT_PUBLIC_SANITY_DATASET)
    const token = assertEnv('SANITY_API_READ_TOKEN', env.SANITY_API_READ_TOKEN)

    return createClient({
      projectId,
      dataset,
      apiVersion: '2025-09-25',
      token,
      useCdn: false,
    })
  }
}

const client = await createSanityClient()

const legacyTypes = Object.keys(legacyToneByType)

const pages = await client.fetch(
  `*[_type == "page" && defined(slug.current) && count(pageBuilder[_type in $legacyTypes]) > 0]{
    _id,
    "slug": slug.current,
    pageBuilder
  }`,
  {legacyTypes},
)

if (!pages.length) {
  console.log('No legacy page CTA blocks found.')
  process.exit(0)
}

for (const page of pages) {
  let changed = false

  const nextPageBuilder = (page.pageBuilder || []).map((block) => {
    const tone = legacyToneByType[block?._type]

    if (!tone) {
      return block
    }

    changed = true

    return {
      ...block,
      _type: 'pageBottomCtaBlock',
      tone,
    }
  })

  if (!changed) {
    continue
  }

  await client.patch(page._id).set({pageBuilder: nextPageBuilder}).commit({autoGenerateArrayKeys: false})
  console.log(`Migrated CTA block(s) on page: ${page.slug}`)
}

console.log('CTA migration complete.')