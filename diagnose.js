import axios from 'axios'
import { config } from 'dotenv'

config({ override: true })

const IAM_URL    = process.env.IBM_IAM_URL
const API_KEY    = process.env.WATSONX_API_KEY
const PROJECT_ID = process.env.WATSONX_PROJECT_ID

async function getToken() {
  const body = new URLSearchParams({ grant_type: 'urn:ibm:params:oauth:grant-type:apikey', apikey: API_KEY })
  const r = await axios.post(IAM_URL, body.toString(), {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 15000,
  })
  return r.data.access_token
}

async function main() {
  console.log('\n  ══ IBM Account Diagnostic ══')
  console.log('  Project ID:', PROJECT_ID, '\n')

  const token = await getToken()
  const h = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }

  // ── 1. All WML instances on the account ─────────────────────────────────
  console.log('  [1] WML instances on your account (pm-20 = Watson Machine Learning):')
  try {
    const r = await axios.get(
      'https://resource-controller.cloud.ibm.com/v2/resource_instances?resource_id=pm-20&limit=50',
      { headers: h, timeout: 15000 }
    )
    const list = r.data?.resources || []
    if (!list.length) {
      console.log('      ✗ NONE FOUND — WML is not provisioned on this account\n')
    } else {
      list.forEach((x, i) => {
        console.log(`      [${i}] name: ${x.name}`)
        console.log(`          id:     ${x.guid}`)
        console.log(`          region: ${x.region_id}`)
        console.log(`          state:  ${x.state}`)
        console.log()
      })
    }
  } catch(e) {
    console.log('      Error:', e.response?.status, JSON.stringify(e.response?.data).slice(0,150), '\n')
  }

  // ── 2. Project details ───────────────────────────────────────────────────
  console.log('  [2] Project details (what is linked to your project):')
  try {
    const r = await axios.get(
      `https://api.dataplatform.cloud.ibm.com/v2/projects/${PROJECT_ID}`,
      { headers: h, timeout: 15000 }
    )
    const entity = r.data?.entity || {}
    console.log('      name:    ', entity.name)
    console.log('      status:  ', entity.settings?.status)
    console.log('      compute (WML):')
    const compute = entity.compute || []
    if (!compute.length) console.log('        ✗ NO WML LINKED')
    compute.forEach(c => {
      console.log(`        name: ${c.name}  |  guid: ${c.guid}  |  type: ${c.type}`)
    })
    console.log('      storage (COS):')
    const storage = entity.storage || {}
    console.log(`        resource_crn: ${storage.resource_crn?.slice(0,60) || 'none'}`)
  } catch(e) {
    const msg = JSON.stringify(e.response?.data).slice(0,200)
    console.log('      Error:', e.response?.status, msg)
    if (e.response?.status === 404) {
      console.log('      ✗ PROJECT DOES NOT EXIST — it was fully deleted from IBM servers')
    }
  }

  // ── 3. List all projects ─────────────────────────────────────────────────
  console.log('\n  [3] All projects on your account:')
  try {
    const r = await axios.get(
      'https://api.dataplatform.cloud.ibm.com/v2/projects?limit=10',
      { headers: h, timeout: 15000 }
    )
    const projects = r.data?.resources || []
    if (!projects.length) {
      console.log('      ✗ NO PROJECTS FOUND')
    } else {
      projects.forEach((p, i) => {
        console.log(`      [${i}] ${p.entity?.name || 'unnamed'}`)
        console.log(`          id: ${p.metadata?.guid}`)
        console.log(`          WML linked: ${(p.entity?.compute||[]).map(c=>c.name).join(', ') || 'none'}`)
        console.log()
      })
    }
  } catch(e) {
    console.log('      Error:', e.response?.status, JSON.stringify(e.response?.data).slice(0,150))
  }

  console.log()
}

main().catch(e => { console.error(e.message); process.exit(1) })
