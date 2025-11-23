import { useState } from "react";

export default function Rooms({
  me,
  currentRoomId,
  roomMessages,
  onJoinRoom,
  onSend,
}) {
  const [roomInput, setRoomInput] = useState("");
  const [text, setText] = useState("");

  const handleJoin = (e) => {
    e.preventDefault();
    if (!roomInput.trim()) return;
    onJoinRoom(roomInput.trim());
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <header style={{ marginBottom: 10 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Room chat</h2>
        <p style={{ margin: 0, fontSize: 12, color: "#f9a8d4" }}>
          Create or join a room with the same ID as your friends and chat
          together.
        </p>
      </header>

      <form
        onSubmit={handleJoin}
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 10,
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1 }}>
          <div className="label">Room ID</div>
          <input
            className="input"
            placeholder="e.g. cse3a-study, project-tomod, your-name-room"
            value={roomInput}
            onChange={(e) => setRoomInput(e.target.value)}
          />
        </div>
        <button
          className="btn btn-primary"
          type="submit"
          style={{ marginTop: 18 }}
        >
          {currentRoomId ? "Switch room" : "Join room"}
        </button>
      </form>

      {currentRoomId && (
        <div
          style={{
            fontSize: 12,
            color: "#f9a8d4",
            marginBottom: 6,
          }}
        >
          Connected to room:{" "}
          <span style={{ fontWeight: 600, color: "#fda4af" }}>
            {currentRoomId}
          </span>
        </div>
      )}

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          borderRadius: 12,
          border: "1px solid rgba(244,114,182,0.45)",
          background: "rgba(10,4,24,0.95)",
          padding: 10,
          marginBottom: 8,
        }}
      >
        {currentRoomId ? (
          roomMessages.length === 0 ? (
            <div style={{ fontSize: 12, color: "#f9a8d4" }}>
              No messages yet. Say hi 👋
            </div>
          ) : (
            roomMessages.map((m) => {
              const mine = m.from === me._id;
              return (
                <div
                  key={m.id || m.createdAt}
                  style={{
                    display: "flex",
                    justifyContent: mine ? "flex-end" : "flex-start",
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "70%",
                      padding: "6px 10px",
                      borderRadius: 999,
                      fontSize: 13,
                      background: mine
                        ? "linear-gradient(135deg,#ec4899,#a855f7)"
                        : "rgba(24,6,44,0.95)",
                      color: mine ? "white" : "#fdf2ff",
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })
          )
        ) : (
          <div style={{ fontSize: 12, color: "#f9a8d4" }}>
            Enter a room ID and click &ldquo;Join room&rdquo; to start chatting
            with your friends.
          </div>
        )}
      </div>

      <form
        onSubmit={handleSend}
        style={{
          display: "flex",
          gap: 8,
        }}
      >
        <input
          className="input"
          placeholder={
            currentRoomId
              ? "Type a message to this room..."
              : "Join a room first to send messages..."
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!currentRoomId}
        />
        <button
          className="btn btn-primary"
          type="submit"
          disabled={!currentRoomId}
        >
          Send
        </button>
      </form>
    </div>
  );
}
