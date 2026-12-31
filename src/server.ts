import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 5000

app.use(helmet())

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
}))

app.use(express.json({ limit: '10kb' }))

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
}))

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Welcome to CAMPUS CONNECT API',
  })
})

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'CAMPUS CONNECT backend is running!',
    timestamp: new Date().toISOString(),
  })
})

app.listen(PORT, () => {
  console.log(`CAMPUS CONNECT backend running at http://localhost:${PORT}`)
})