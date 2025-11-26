import express from "express"
import pool from "../db.js"
import { authenticateToken } from "../middleware/auth.js"
import { upload } from "../middleware/upload.js"

const router = express.Router()

// Get all CCTV records
router.get("/", async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [records] = await connection.query("SELECT * FROM cctv_records ORDER BY recorded_at DESC")
    connection.release()
    res.json(records)
  } catch (error) {
    console.log("[v0] Get CCTV error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Upload CCTV footage (protected)
router.post("/upload", authenticateToken, upload.single("footage"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" })
    }

    const { location, description } = req.body
    const fileUrl = `/uploads/cctv/${req.file.filename}`

    const connection = await pool.getConnection()
    const [result] = await connection.query(
      "INSERT INTO cctv_records (location, description, file_url) VALUES (?, ?, ?)",
      [location, description, fileUrl],
    )
    connection.release()

    res.status(201).json({
      id: result.insertId,
      file_url: fileUrl,
      message: "CCTV footage uploaded successfully",
    })
  } catch (error) {
    console.log("[v0] Upload CCTV error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Delete CCTV record (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection()
    await connection.query("DELETE FROM cctv_records WHERE id = ?", [req.params.id])
    connection.release()

    res.json({ message: "CCTV record deleted successfully" })
  } catch (error) {
    console.log("[v0] Delete CCTV error:", error)
    res.status(500).json({ error: error.message })
  }
})

export default router
