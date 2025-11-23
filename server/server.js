import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./src/routes/auth.js";
import userRoutes from "./src/routes/users.js";
import messageRoutes from "./src/routes/messages.js";
import { authSocketMiddleware } from "./src/socket/authSocket.js";
import Message from "./src/models/Message.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  },
});


// Simple in-memory storage for room messages (not in DB)
const roomMessages = {}; // { roomKey: [ { from, text, createdAt } ] }

// DB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error", err));

// Middleware
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // mobile apps / curl
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS: " + origin));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

// Socket.io auth
io.use(authSocketMiddleware);

// Socket.io events
io.on("connection", (socket) => {
  const userId = socket.userId;
  console.log("User connected:", userId);

  // Private direct messages → each user has their own room
  socket.join(userId);

  // 1:1 messaging
  socket.on("sendMessage", async ({ to, text }) => {
    if (!to || !text) return;
    try {
      const msg = await Message.create({
        from: userId,
        to,
        text,
      });

      const payload = {
        _id: msg._id,
        from: userId,
        to,
        text: msg.text,
        createdAt: msg.createdAt,
      };

      // send to receiver and sender
      io.to(to).emit("newMessage", payload);
      io.to(userId).emit("newMessage", payload);
    } catch (err) {
      console.error("Socket sendMessage error", err);
    }
  });

  // === ROOM CHAT FEATURE FOR TOMOD ===
  // Join a room by ID (everyone using same ID shares a chat)
  socket.on("joinRoom", (roomId) => {
    if (!roomId || typeof roomId !== "string") return;
    const roomKey = `room:${roomId}`;
    socket.join(roomKey);

    const history = roomMessages[roomKey] || [];
    socket.emit("roomJoined", { roomId, history });
    console.log(`User ${userId} joined room ${roomId}`);
  });

  // Send a message to a room
  socket.on("sendRoomMessage", ({ roomId, text }) => {
    if (!roomId || !text) return;
    const roomKey = `room:${roomId}`;

    const msg = {
      id: `${Date.now()}-${Math.random()}`,
      from: userId,
      text,
      createdAt: new Date().toISOString(),
    };

    if (!roomMessages[roomKey]) roomMessages[roomKey] = [];
    roomMessages[roomKey].push(msg);

    io.to(roomKey).emit("roomMessage", { roomId, message: msg });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", userId);
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
