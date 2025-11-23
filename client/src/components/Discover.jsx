import { useEffect, useState } from "react";
import api from "../api";

export default function Discover({ user, onOpenChat }) {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get("/users/discover")
      .then((res) => setPeople(res.data))
      .finally(() => setLoading(false));
  }, []);

  const sendRequest = async (id) => {
    setSending(id);
    try {
      await api.post(`/users/connect/${id}`);
      alert("Connection request sent ✅");
    } catch (err) {
      alert(err.response?.data?.message || "Error sending request");
    } finally {
      setSending(null);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 20 }}>Discover</h2>
          <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>
            Students near you, similar interests & branches.
          </p>
        </div>
      </header>

      {loading ? (
        <div style={{ padding: 16, color: "#9ca3af", fontSize: 14 }}>
          Loading people...
        </div>
      ) : people.length === 0 ? (
        <div style={{ padding: 16, color: "#9ca3af", fontSize: 14 }}>
          No one to discover right now.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 12,
            overflowY: "auto",
            paddingRight: 4,
          }}
        >
          {people.map((p) => (
            <div
              key={p._id}
              style={{
                borderRadius: 14,
                border: "1px solid rgba(148,163,184,0.3)",
                padding: 12,
                background: "rgba(15,23,42,0.9)",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 999,
                    background:
                      "radial-gradient(circle at top left, #4f46e5, #22c55e)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                  }}
                >
                  {p.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>
                    {p.branch || "Student"} · {p.year || "Year?"}
                  </div>
                  <div style={{ fontSize: 11, color: "#6b7280" }}>
                    {p.college}
                  </div>
                </div>
              </div>

              {p.bio && (
                <div style={{ fontSize: 12, color: "#d1d5db" }}>{p.bio}</div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.skills?.slice(0, 3).map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
                {p.interests?.slice(0, 3).map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 6,
                  marginTop: 6,
                }}
              >
                <button
                  className="btn btn-ghost"
                  style={{ fontSize: 12 }}
                  onClick={() => onOpenChat(p)}
                >
                  Message
                </button>
                <button
                  className="btn btn-primary"
                  style={{ fontSize: 12 }}
                  disabled={sending === p._id}
                  onClick={() => sendRequest(p._id)}
                >
                  {sending === p._id ? "Sending..." : "Connect"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
