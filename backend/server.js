import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

// Route imports
import authRoutes from "./routes/auth.js"
import eventsRoutes from "./routes/events.js"
import galleryRoutes from "./routes/gallery.js"
import cctvRoutes from "./routes/cctv.js"

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded files
app.use("/uploads", express.static("uploads"))

// API Routes
app.use("/api/auth", authRoutes)
app.use("/api/events", eventsRoutes)
app.use("/api/gallery", galleryRoutes)
app.use("/api/cctv", cctvRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running" })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("[v0] Error:", err)
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
    status: err.status || 500,
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
