import axios from 'axios'
import { config } from 'dotenv'

config()

const HOST     = 'https://au-syd.watson-orchestrate.cloud.ibm.com'
const AGENT_ID = '7a015393-2067-41eb-8b8f-76f6c78d4a3d'
const ORCH_ID  = '309c9f972c9045459893195fee6b350f_065900bb-10ad-4885-9578-2aeb3a134ae1'
const instanceId = ORCH_ID.split('_')[1]  // 065900bb-10ad-4885-9578-2aeb3a134ae1

async function main() {
  console.log('\n  Fetching wxoLoader.js to extract internal API endpoints...\n')

  // 1. Fetch the loader
  let src = ''
  try {
    const r = await axios.get(HOST + '/wxochat/wxoLoader.js', { timeout: 15000 })
    src = r.data
    console.log('  Loader size:', src.length, 'bytes')
  } catch(e) {
    console.log('  Failed to fetch loader:', e.message)
    process.exit(1)
  }

  // 2. Extract all /api/ and /v1/ path patterns from the JS source
  const pathMatterns = []

  // Match string literals containing API paths
  const strMatches = src.match(/["'`][^"'`]*(?:\/api\/|\/v[0-9]\/|\/wxo)[^"'`]{2,60}["'`]/g) || []
  strMatches.forEach(m => pathMatterns.push(m.replace(/["'`]/g, '').trim()))

  // Match template literals with variable interpolation
  const tplMatches = src.match(/`[^`]*\/(?:api|v[0-9]|wxo|instances)[^`]{2,80}`/g) || []
  tplMatches.forEach(m => pathMatterns.push(m.trim()))

  const unique = [...new Set(pathMatterns)].filter(p => p.length > 3)
  console.log('\n  API path strings found in loader (' + unique.length + ' total):')
  unique.slice(0, 40).forEach(p => console.log('   ', p))

  // 3. Also look for the main chat bundle to get deeper paths
  console.log('\n  Looking for main bundle references...')
  const bundles = src.match(/src="[^"]+\.js"/g) || src.match(/["'`][^"'`]+\.js["'`]/g) || []
  bundles.slice(0, 5).forEach(b => console.log('   bundle ref:', b))

  // 4. Try to find the base URL pattern used internally
  const basePatterns = src.match(/hostURL[^;]{1,60}/g) || []
  basePatterns.slice(0, 5).forEach(p => console.log('   hostURL usage:', p))

  // 5. Search for 'chat', 'session', 'message' near API paths
  const chatPaths = src.match(/['"]\/?(?:api\/|v\d\/|wxo\/)(?:[a-z0-9\-_/{}]+)?(?:chat|session|message)[a-z0-9\-_/{}]*['"]/gi) || []
  console.log('\n  Chat-related paths:')
  chatPaths.slice(0, 20).forEach(p => console.log('   ', p))

  // 6. Save first 3000 chars of loader for manual inspection
  console.log('\n  First 1500 chars of loader source:')
  console.log('  ---')
  console.log(src.slice(0, 1500))
  console.log('  ---\n')
}

main().catch(e => { console.error(e.message); process.exit(1) })
