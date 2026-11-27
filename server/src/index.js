const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
require("dotenv").config()

const { generalLimiter, authLimiter } = require("./middleware/rateLimiter")
const authRoutes = require("./routes/auth")
const noteRoutes = require("./routes/notes")

const app = express()

// Security
app.use(helmet())
app.use(generalLimiter)

// CORS
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))

// Body parsing
app.use(express.json({ limit: "10kb"}))

// Rate Limiting auth routes
app.use("/api/auth/login", authLimiter)
app.use("/api/auth/register", authLimiter)

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/notes", noteRoutes)

// Health Check
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() })
})

// Error handler
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err)
    res.status(500).json({ error: "Internal server error" })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})