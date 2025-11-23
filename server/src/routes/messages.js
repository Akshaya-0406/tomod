import express from "express";
import Message from "../models/Message.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// GET /api/messages/:userId (conversation between me and other userId)
router.get("/:userId", authMiddleware, async (req, res) => {
  try {
    const otherId = req.params.userId;
    const meId = req.userId;

    const messages = await Message.find({
      $or: [
        { from: meId, to: otherId },
        { from: otherId, to: meId }
      ]
    })
      .sort({ createdAt: 1 })
      .lean();

    res.json(messages);
  } catch (err) {
    console.error("Get messages error", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
