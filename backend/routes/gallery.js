import express from "express"
import pool from "../db.js"
import { authenticateToken } from "../middleware/auth.js"
import { upload } from "../middleware/upload.js"

const router = express.Router()

// Get all gallery images
router.get("/", async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [images] = await connection.query("SELECT * FROM gallery ORDER BY uploaded_at DESC")
    connection.release()
    res.json(images)
  } catch (error) {
    console.log("[v0] Get gallery error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Upload gallery image (protected)
router.post("/upload", authenticateToken, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" })
    }

    const { title, description } = req.body
    const imageUrl = `/uploads/gallery/${req.file.filename}`

    const connection = await pool.getConnection()
    const [result] = await connection.query("INSERT INTO gallery (title, description, image_url) VALUES (?, ?, ?)", [
      title || req.file.originalname,
      description,
      imageUrl,
    ])
    connection.release()

    res.status(201).json({
      id: result.insertId,
      image_url: imageUrl,
      message: "Image uploaded successfully",
    })
  } catch (error) {
    console.log("[v0] Upload gallery error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Delete gallery image (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [images] = await connection.query("SELECT image_url FROM gallery WHERE id = ?", [req.params.id])

    if (images.length === 0) {
      connection.release()
      return res.status(404).json({ error: "Image not found" })
    }

    await connection.query("DELETE FROM gallery WHERE id = ?", [req.params.id])
    connection.release()

    res.json({ message: "Image deleted successfully" })
  } catch (error) {
    console.log("[v0] Delete gallery error:", error)
    res.status(500).json({ error: error.message })
  }
})

export default router
