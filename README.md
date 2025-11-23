🎓 Tomod — Student Networking & Real-Time Chat Platform

Tomod is a modern campus networking platform that helps students discover peers, build meaningful connections, and collaborate in real time.
Designed with a clean UI, rich magenta theme, and smooth animations, Tomod provides a friendly way for students to:

Connect with classmates

Chat privately (1-1)

Join shared rooms (using a room ID)

Build campus networks effortlessly

This project was built as part of my internship portfolio.

🚀 Features
🔐 Authentication

Register & Login using JWT

Secure API endpoints

Protected routes for logged-in users

🧑‍🤝‍🧑 Discover Students

Find people from your college

View profiles, interests, bio

Send/accept connection requests

💬 1-to-1 Private Chat

Real-time messaging powered by Socket.io

Message history saved in MongoDB

Responsive chat UI (magenta bubble theme)

🏠 Room Chat (Group Chats)

Join any room simply by entering a room ID

Friends entering the same room can chat together instantly

Messages stored in memory (lightweight for demo use)

Perfect for:

Study groups

Project teams

Club meetings

👤 Profile Management

Update name, bio, interests, college

Summary card styled with Tomod’s signature gradient

🎨 Modern UI/UX

Rich magenta + purple gradients

Soft glass-card design

Smooth animations & transitions

Tailored for student/comfy vibe

⚙️ Tech Stack
Frontend

React + Vite

Axios

Socket.io-client

Custom CSS, gradients & animations

Backend

Node.js

Express

MongoDB + Mongoose

Socket.io

JWT Authentication

CORS configured for deployment

Deployment

Frontend → Vercel

Backend → Render

Database → MongoDB Atlas

📦 Live Demo

Frontend (Vercel):
➡️ https://tomod-bice.vercel.app

Backend API (Render):
➡️ https://tomod.onrender.com/api

🛠️ Installation (Local Setup)

Clone the repo:

git clone https://github.com/Akshaya-0406/tomod.git
cd tomod

Backend
cd server
npm install


Create .env:

MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173


Run:

npm run dev

Frontend
cd ../client
npm install
npm run dev

💡 Why I Built This

I wanted to create a simple yet complete real-time networking app for students like me.
Tomod showcases:

Full MERN development skills

Real-time websockets

Authentication

Deployment experience

UI design sense

Perfect for internship and project demonstrations. 🚀

🤝 Contributions & Improvements

Future enhancements:

Push notifications

Better group chat persistence

Profile photos

Friend suggestions using ML

File sharing in chats

Contributions, issues and suggestions are always welcome!

📬 Contact

Akshaya Donthi S
GitHub: @Akshaya-0406
