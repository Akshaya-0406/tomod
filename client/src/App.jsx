import { useEffect, useState } from "react";
import api from "./api";
import AuthScreen from "./components/AuthScreen";
import Sidebar from "./components/Sidebar";
import Discover from "./components/Discover";
import Connections from "./components/Connections";
import Chat from "./components/Chat";
import Profile from "./components/Profile";
import Rooms from "./components/Rooms";
import { io } from "socket.io-client";

let socket;

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("discover"); // "discover" | "connections" | "chat" | "profile" | "rooms"
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [connections, setConnections] = useState([]);
  const [requests, setRequests] = useState([]);
  const [messages, setMessages] = useState({}); // { userId: [msgs] }

  // Room chat state
  const [currentRoomId, setCurrentRoomId] = useState("");
  const [roomMessages, setRoomMessages] = useState([]); // [ { id, from, text, createdAt } ]

  // Load user on start
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    api
      .get("/users/me")
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
      });
  }, []);

  // Load connections & requests once logged in
  useEffect(() => {
    if (!user) return;
    api.get("/users/connections").then((res) => setConnections(res.data));
    api.get("/users/requests").then((res) => setRequests(res.data));
  }, [user]);

  // Socket.io setup
  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("token");
    socket = io("http://localhost:5000", {
      auth: { token },
    });

    socket.on("connect", () => {
      console.log("Socket connected");
    });

    // 1:1 chat
    socket.on("newMessage", (msg) => {
      const otherId = msg.from === user._id ? msg.to : msg.from;
      setMessages((prev) => ({
        ...prev,
        [otherId]: [...(prev[otherId] || []), msg],
      }));
    });

    // Room chat
    socket.on("roomJoined", ({ roomId, history }) => {
      setCurrentRoomId(roomId);
      setRoomMessages(history || []);
    });

    socket.on("roomMessage", ({ roomId, message }) => {
      if (roomId !== currentRoomId) return;
      setRoomMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, currentRoomId]);

  const handleAuthSuccess = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setConnections([]);
    setRequests([]);
    setMessages({});
    setSelectedChatUser(null);
    setCurrentRoomId("");
    setRoomMessages([]);
    setPage("discover");
  };

  // 1:1 chat
  const openChatWith = async (u) => {
    setSelectedChatUser(u);
    setPage("chat");
    if (!messages[u._id]) {
      const res = await api.get(`/messages/${u._id}`);
      setMessages((prev) => ({
        ...prev,
        [u._id]: res.data,
      }));
    }
  };

  const sendMessage = (toUserId, text) => {
    if (!text.trim()) return;
    socket.emit("sendMessage", { to: toUserId, text });
  };

  // Room chat handlers
  const joinRoom = (roomId) => {
    if (!roomId.trim()) return;
    socket.emit("joinRoom", roomId.trim());
    setPage("rooms");
  };

  const sendRoomMessage = (text) => {
    if (!currentRoomId || !text.trim()) return;
    socket.emit("sendRoomMessage", {
      roomId: currentRoomId,
      text,
    });
  };

  if (!user) {
    return <AuthScreen onAuth={handleAuthSuccess} />;
  }

  return (
    <div className="app">
      <div
        className="card"
        style={{
          width: 260,
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <Sidebar
          user={user}
          page={page}
          setPage={setPage}
          onLogout={handleLogout}
          requests={requests}
        />
      </div>

      <div
        className="card"
        style={{
          flex: 1,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {page === "discover" && (
          <Discover user={user} onOpenChat={openChatWith} />
        )}

        {page === "connections" && (
          <Connections
            connections={connections}
            requests={requests}
            setRequests={setRequests}
            reloadConnections={async () => {
              const res = await api.get("/users/connections");
              setConnections(res.data);
            }}
            onOpenChat={openChatWith}
          />
        )}

        {page === "chat" && selectedChatUser && (
          <Chat
            me={user}
            other={selectedChatUser}
            messages={messages[selectedChatUser._id] || []}
            onSend={(text) => sendMessage(selectedChatUser._id, text)}
          />
        )}

        {page === "profile" && <Profile user={user} setUser={setUser} />}

        {page === "rooms" && (
          <Rooms
            me={user}
            currentRoomId={currentRoomId}
            roomMessages={roomMessages}
            onJoinRoom={joinRoom}
            onSend={sendRoomMessage}
          />
        )}

        {page === "chat" && !selectedChatUser && (
          <div style={{ padding: 16, color: "#9ca3af" }}>
            Select someone from Connections to chat.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
