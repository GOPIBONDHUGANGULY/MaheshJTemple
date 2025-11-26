import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import pool from "../db.js"

const router = express.Router()

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" })
    }

    const connection = await pool.getConnection()
    const [rows] = await connection.query("SELECT * FROM admin_users WHERE email = ?", [email])
    connection.release()

    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const admin = rows[0]
    const isValidPassword = await bcrypt.compare(password, admin.password)

    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: "24h" })

    res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } })
  } catch (error) {
    console.log("[v0] Login error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Register Admin (protected)
router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password || !name) {
      return res.status(400).json({ error: "All fields required" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const connection = await pool.getConnection()
    await connection.query("INSERT INTO admin_users (email, password, name) VALUES (?, ?, ?)", [
      email,
      hashedPassword,
      name,
    ])
    connection.release()

    res.status(201).json({ message: "Admin user created successfully" })
  } catch (error) {
    console.log("[v0] Register error:", error)
    res.status(500).json({ error: error.message })
  }
})

export default router
