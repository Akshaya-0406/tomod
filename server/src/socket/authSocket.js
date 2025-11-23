import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authSocketMiddleware = (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error("No auth token"));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    console.error("Socket auth error", err.message);
    next(new Error("Invalid token"));
  }
};
