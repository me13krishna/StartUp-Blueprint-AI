import axios from 'axios'
import { config } from 'dotenv'

config()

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
  console.log('\n  Listing all WML instances & project services...\n')
  const token = await getToken()
  console.log('  IAM token: OK\n')

  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }

  // 1. List all resource instances for this account (WML ones)
  console.log('  ── All Watson Machine Learning instances on your account:\n')
  try {
    const r = await axios.get(
      'https://resource-controller.cloud.ibm.com/v2/resource_instances' +
      '?resource_id=pm-20&limit=20',
      { headers, timeout: 15000 }
    )
    const instances = r.data?.resources || []
    if (instances.length === 0) {
      console.log('  None found — WML service may not be provisioned yet.')
    }
    instances.forEach((inst, i) => {
      console.log('  [' + i + '] id     :', inst.id || inst.guid)
      console.log('      name   :', inst.name)
      console.log('      region :', inst.region_id || inst.resource_group_crn)
      console.log('      state  :', inst.state)
      console.log('      crn    :', inst.crn?.slice(0, 80))
      console.log()
    })
  } catch(e) {
    console.log('  Error listing instances:', e.response?.status, JSON.stringify(e.response?.data).slice(0,200))
  }

  // 2. Get project details to see which WML is currently linked
  console.log('  ── Project services currently linked:\n')
  try {
    const r = await axios.get(
      'https://api.dataplatform.cloud.ibm.com/v2/projects/' + PROJECT_ID,
      { headers, timeout: 15000 }
    )
    const compute = r.data?.entity?.compute || []
    const services = r.data?.entity?.storage || []
    console.log('  compute/WML entries:', JSON.stringify(compute, null, 2))
    console.log('  storage entries:', JSON.stringify(services, null, 2))
  } catch(e) {
    console.log('  Error fetching project:', e.response?.status, JSON.stringify(e.response?.data).slice(0,200))
  }
}

main().catch(e => { console.error(e.message); process.exit(1) })
