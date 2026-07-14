/**
 * Blueprint API Service
 * Communicates with the Express backend which proxies to IBM watsonx Orchestrate.
 */

import axios from 'axios'

const API_BASE = '/api'

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 150_000, // 2.5-minute timeout for AI generation
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor for unified error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('The request timed out. IBM watsonx Orchestrate may be under high load. Please try again.')
    }
    if (!error.response) {
      throw new Error('Unable to connect to the backend server. Make sure it is running on port 3001.')
    }
    const message = error.response.data?.error || error.message
    throw new Error(message)
  },
)

/**
 * Generate a startup blueprint by calling the backend API.
 * @param {Object} params - { idea, industry, country, stage, budget }
 * @returns {Promise<Object>} - The structured blueprint JSON from watsonx Orchestrate
 */
export async function generateBlueprintAPI({ idea, industry, country, stage, budget }) {
  const response = await apiClient.post('/generate-blueprint', {
    idea,
    industry,
    country,
    stage,
    budget,
  })

  if (!response.data?.success || !response.data?.blueprint) {
    throw new Error('Invalid response received from the server.')
  }

  return response.data.blueprint
}

/**
 * Check if the backend server is reachable.
 */
export async function checkServerHealth() {
  try {
    const response = await apiClient.get('/health', { timeout: 5000 })
    return response.data?.status === 'ok'
  } catch {
    return false
  }
}
