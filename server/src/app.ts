import express from 'express'
import healthRouter from './routes/health.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFoundHandler } from './middleware/notFoundHandler.js'

export function buildApp() {
  const app = express()

  app.use(express.json())
  app.use('/api', healthRouter)
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
