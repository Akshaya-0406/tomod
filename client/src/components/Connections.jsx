import api from "../api";

export default function Connections({
  connections,
  requests,
  setRequests,
  reloadConnections,
  onOpenChat,
}) {
  const respond = async (id, action) => {
    try {
      await api.post(`/users/requests/${id}/respond`, { action });
      setRequests((prev) => prev.filter((r) => r._id !== id));
      if (action === "accept") {
        await reloadConnections();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <header style={{ marginBottom: 10 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Connections</h2>
        <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>
          Incoming requests & people you’re connected with.
        </p>
      </header>

      <div style={{ display: "flex", gap: 16, flex: 1, overflow: "hidden" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 13,
              marginBottom: 6,
              color: "#e5e7eb",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>Requests</span>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>
              {requests.length} pending
            </span>
          </div>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              borderRadius: 12,
              border: "1px solid rgba(148,163,184,0.3)",
              padding: 8,
              background: "rgba(15,23,42,0.9)",
            }}
          >
            {requests.length === 0 ? (
              <div style={{ fontSize: 12, color: "#9ca3af" }}>
                No pending requests.
              </div>
            ) : (
              requests.map((r) => (
                <div
                  key={r._id}
                  style={{
                    padding: 8,
                    borderRadius: 10,
                    border: "1px solid rgba(148,163,184,0.3)",
                    marginBottom: 6,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 13 }}>
                    <div style={{ fontWeight: 500 }}>{r.from.name}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af" }}>
                      {r.from.branch} · {r.from.year}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      className="btn btn-ghost"
                      style={{
                        fontSize: 11,
                        border: "1px solid rgba(239,68,68,0.6)",
                      }}
                      onClick={() => respond(r._id, "reject")}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-primary"
                      style={{ fontSize: 11 }}
                      onClick={() => respond(r._id, "accept")}
                    >
                      Accept
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div style={{ flex: 1.3, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 13,
              marginBottom: 6,
              color: "#e5e7eb",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>People</span>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>
              {connections.length} connections
            </span>
          </div>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              borderRadius: 12,
              border: "1px solid rgba(148,163,184,0.3)",
              padding: 8,
              background: "rgba(15,23,42,0.9)",
            }}
          >
            {connections.length === 0 ? (
              <div style={{ fontSize: 12, color: "#9ca3af" }}>
                No connections yet. Start sending requests from Discover.
              </div>
            ) : (
              connections.map((c) => (
                <div
                  key={c._id}
                  style={{
                    padding: 8,
                    borderRadius: 10,
                    border: "1px solid rgba(148,163,184,0.3)",
                    marginBottom: 6,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 13 }}>
                    <div style={{ fontWeight: 500 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af" }}>
                      {c.branch} · {c.year}
                    </div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>
                      {c.college}
                    </div>
                  </div>
                  <button
                    className="btn btn-primary"
                    style={{ fontSize: 12 }}
                    onClick={() => onOpenChat(c)}
                  >
                    Message
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
