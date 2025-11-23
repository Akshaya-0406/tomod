import { useState } from "react";

export default function Chat({ me, other, messages, onSend }) {
  const [text, setText] = useState("");

  const submit = (e) => {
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
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background:
              "radial-gradient(circle at top left, #4f46e5, #22c55e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
          }}
        >
          {other.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>{other.name}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            {other.branch} · {other.year}
          </div>
        </div>
      </header>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: 10,
          borderRadius: 12,
          border: "1px solid rgba(148,163,184,0.3)",
          background: "rgba(15,23,42,0.9)",
        }}
      >
        {messages.length === 0 ? (
          <div style={{ fontSize: 12, color: "#9ca3af" }}>
            Start the conversation ✨
          </div>
        ) : (
          messages.map((m) => {
            const mine = m.from === me._id;
            return (
              <div
                key={m._id + m.createdAt}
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
                      ? "linear-gradient(135deg,#4f46e5,#6366f1)"
                      : "rgba(15,23,42,0.85)",
                    color: mine ? "white" : "#e5e7eb",
                  }}
                >
                  {m.text}
                </div>
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={submit}
        style={{
          display: "flex",
          gap: 8,
          marginTop: 8,
        }}
      >
        <input
          className="input"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Send
        </button>
      </form>
    </div>
  );
}
