import express from 'express'
import cors from 'cors'
import { rateLimit } from 'express-rate-limit'
import dotenv from 'dotenv'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { existsSync } from 'fs'
import { generateBlueprint } from './routes/blueprint.js'

// Always load .env from the project root regardless of where node is invoked from
const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: resolve(__dirname, '../.env') })

const app = express()
const PORT = process.env.PORT || 3001
const IS_PROD = process.env.NODE_ENV === 'production'

// Middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// CORS — in production the frontend is served from the same origin, so only
// allow an explicit CLIENT_ORIGIN when set (useful for local dev).
if (!IS_PROD) {
  app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }))
}

// Rate limiting to protect the Orchestrate API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a few minutes before trying again.' },
})

app.use('/api', limiter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    service: 'StartUp Mentor Backend',
  })
})

// Blueprint generation route
app.post('/api/generate-blueprint', generateBlueprint)

// ── Serve built React frontend in production ──────────────────────────────────
const distPath = resolve(__dirname, '../dist')
if (IS_PROD && existsSync(distPath)) {
  app.use(express.static(distPath))
  // All non-API routes → React app (client-side routing)
  app.get('*', (req, res) => {
    res.sendFile(resolve(distPath, 'index.html'))
  })
} else {
  // Development: 404 for unknown routes
  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
  })
}

// Global error handler
app.use((err, req, res, _next) => {
  console.error('[Server Error]', err.message)
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

app.listen(PORT, () => {
  console.log(`\n🚀 StartUp Mentor — Backend running on http://localhost:${PORT}`)
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`)
})
