const { createClient } = require('@sanity/client');
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  useCdn: false,
  apiVersion: '2023-05-03',
  token: process.env.SANITY_API_READ_TOKEN || process.env.SANITY_API_TOKEN,
  perspective: 'previewDrafts',
});

async function run() {
  const query = '*[_type == "page" && slug.current == "roasting"][0]';
  const page = await client.fetch(query);
  if (!page) {
    console.log("No page found with slug 'roasting' (using previewDrafts perspective)");
    return;
  }
  
  const block = (page.pageBuilder || []).find(b => b._type === 'roastingComparisonToolBlock');
  if (!block) {
    console.log("No roastingComparisonToolBlock found in pageBuilder.");
    return;
  }

  const mapMaterials = (materials) => (materials || []).map(m => ({
    _key: m._key,
    code: m.code,
    name: m.name,
    sub: m.sub
  }));

  const output = {
    draftId: page._id,
    blockKey: block._key,
    bioMaterials: mapMaterials(block.bioMaterials),
    petroleumMaterials: mapMaterials(block.petroleumMaterials)
  };

  console.log(JSON.stringify(output, null, 2));
}

run().catch(console.error);
