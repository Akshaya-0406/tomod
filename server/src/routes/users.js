import express from "express";
import User from "../models/User.js";
import ConnectionRequest from "../models/ConnectionRequest.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// GET /api/users/me
router.get("/me", authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId).select("-passwordHash");
  res.json(user);
});

// PUT /api/users/me
router.put("/me", authMiddleware, async (req, res) => {
  try {
    const { name, college, year, branch, bio, skills, interests } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        college,
        year,
        branch,
        bio,
        skills,
        interests
      },
      { new: true }
    ).select("-passwordHash");

    res.json(user);
  } catch (err) {
    console.error("Update me error", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/users/discover
router.get("/discover", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.userId);
    const users = await User.find({
      _id: { $ne: req.userId }
    }).select("-passwordHash");

    res.json(users);
  } catch (err) {
    console.error("Discover error", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/connect/:id (send request)
router.post("/connect/:id", authMiddleware, async (req, res) => {
  try {
    const toId = req.params.id;
    if (toId === req.userId)
      return res.status(400).json({ message: "Cannot connect to self" });

    const existing = await ConnectionRequest.findOne({
      from: req.userId,
      to: toId,
      status: "pending"
    });

    if (existing)
      return res.status(400).json({ message: "Request already sent" });

    const request = await ConnectionRequest.create({
      from: req.userId,
      to: toId
    });

    res.json(request);
  } catch (err) {
    console.error("Connect error", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/users/requests (incoming)
router.get("/requests", authMiddleware, async (req, res) => {
  try {
    const requests = await ConnectionRequest.find({
      to: req.userId,
      status: "pending"
    }).populate("from", "name college year branch skills interests");

    res.json(requests);
  } catch (err) {
    console.error("Get requests error", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users/requests/:id/respond
router.post("/requests/:id/respond", authMiddleware, async (req, res) => {
  try {
    const { action } = req.body; // "accept" | "reject"
    const reqId = req.params.id;

    const connectionReq = await ConnectionRequest.findById(reqId);
    if (!connectionReq || String(connectionReq.to) !== req.userId) {
      return res.status(404).json({ message: "Request not found" });
    }

    connectionReq.status = action === "accept" ? "accepted" : "rejected";
    await connectionReq.save();

    if (action === "accept") {
      await User.findByIdAndUpdate(req.userId, {
        $addToSet: { connections: connectionReq.from }
      });
      await User.findByIdAndUpdate(connectionReq.from, {
        $addToSet: { connections: connectionReq.to }
      });
    }

    res.json(connectionReq);
  } catch (err) {
    console.error("Respond request error", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/users/connections
router.get("/connections", authMiddleware, async (req, res) => {
  try {
    const me = await User.findById(req.userId).populate(
      "connections",
      "name college year branch skills interests"
    );
    res.json(me.connections);
  } catch (err) {
    console.error("Connections error", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
