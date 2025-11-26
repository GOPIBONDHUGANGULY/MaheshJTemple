import express from "express"
import pool from "../db.js"
import { authenticateToken } from "../middleware/auth.js"

const router = express.Router()

// Get all events
router.get("/", async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [events] = await connection.query("SELECT * FROM events ORDER BY event_date DESC")
    connection.release()
    res.json(events)
  } catch (error) {
    console.log("[v0] Get events error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Get single event
router.get("/:id", async (req, res) => {
  try {
    const connection = await pool.getConnection()
    const [events] = await connection.query("SELECT * FROM events WHERE id = ?", [req.params.id])
    connection.release()

    if (events.length === 0) {
      return res.status(404).json({ error: "Event not found" })
    }
    res.json(events[0])
  } catch (error) {
    console.log("[v0] Get event error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Create event (protected)
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { title, description, event_date, location, image_url } = req.body

    if (!title || !event_date) {
      return res.status(400).json({ error: "Title and date required" })
    }

    const connection = await pool.getConnection()
    const [result] = await connection.query(
      "INSERT INTO events (title, description, event_date, location, image_url) VALUES (?, ?, ?, ?, ?)",
      [title, description, event_date, location, image_url],
    )
    connection.release()

    res.status(201).json({ id: result.insertId, message: "Event created successfully" })
  } catch (error) {
    console.log("[v0] Create event error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Update event (protected)
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const { title, description, event_date, location, image_url } = req.body

    const connection = await pool.getConnection()
    await connection.query(
      "UPDATE events SET title = ?, description = ?, event_date = ?, location = ?, image_url = ? WHERE id = ?",
      [title, description, event_date, location, image_url, req.params.id],
    )
    connection.release()

    res.json({ message: "Event updated successfully" })
  } catch (error) {
    console.log("[v0] Update event error:", error)
    res.status(500).json({ error: error.message })
  }
})

// Delete event (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const connection = await pool.getConnection()
    await connection.query("DELETE FROM events WHERE id = ?", [req.params.id])
    connection.release()

    res.json({ message: "Event deleted successfully" })
  } catch (error) {
    console.log("[v0] Delete event error:", error)
    res.status(500).json({ error: error.message })
  }
})

export default router
