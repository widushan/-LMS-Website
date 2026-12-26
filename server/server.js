import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js'
import { clerkWebhooks, stripeWebhooks } from './controllers/webhooks.js'
import educatorRouter from './routes/educatorRoutes.js'
import { clerkMiddleware } from '@clerk/express'
import connectCloudinary from './configs/cloudinary.js'
import courseRouter from './routes/courseRoutes.js'
import userRouter from './routes/userRoutes.js'


// Initialize Express
const app = express()

// Configure Cloudinary
connectCloudinary()

// Global Middlewares
app.use(cors())

// Ensure MongoDB is connected before handling DB-dependent routes (Vercel serverless-safe)
const ensureDB = async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    console.error('Database connection error:', error.message)
    res.status(500).json({ success: false, message: `Database connection failed: ${error.message}` })
  }
}

// Public & Webhook Routes (do not require Clerk session middleware)
app.get('/', (req, res) => res.send('API Working'))
app.post('/clerk', express.json(), ensureDB, clerkWebhooks)
app.use('/stripe', express.raw({ type: 'application/json' }), ensureDB, stripeWebhooks)
app.use('/api/course', express.json(), ensureDB, courseRouter)

// Authenticated Routes (Clerk middleware + DB)
app.use('/api/educator', clerkMiddleware(), express.json(), ensureDB, educatorRouter)
app.use('/api/user', clerkMiddleware(), express.json(), ensureDB, userRouter)

// Global error handler (keeps CORS headers and returns readable JSON)
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err)
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' })
})

// Local development server (Vercel uses the exported Express app directly)
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
      })
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB:', err.message)
    })
}

export default app
