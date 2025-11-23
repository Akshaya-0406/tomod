export default function Sidebar({ user, page, setPage, onLogout, requests }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 999,
            background:
              "conic-gradient(from 200deg, #ec4899, #a855f7, #22d3ee, #ec4899)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 18,
            boxShadow: "0 0 16px rgba(236,72,153,0.7)",
          }}
        >
          {user.name?.[0]?.toUpperCase() || "T"}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{user.name}</div>
          <div style={{ fontSize: 11, color: "#f9a8d4" }}>
            {user.college || "Tomod user"}
          </div>
        </div>
      </div>

      <div
        style={{
          fontSize: 11,
          color: "#f9a8d4",
          marginBottom: 8,
          opacity: 0.9,
        }}
      >
        Tomod – find your campus friends.
      </div>

      <div style={{ height: 1, background: "rgba(244,114,182,0.5)" }} />

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 14,
          marginTop: 10,
        }}
      >
        <SidebarItem
          label="Discover"
          active={page === "discover"}
          onClick={() => setPage("discover")}
        />
        <SidebarItem
          label="Connections"
          badge={requests.length || null}
          active={page === "connections"}
          onClick={() => setPage("connections")}
        />
        <SidebarItem
          label="Room chat"
          active={page === "rooms"}
          onClick={() => setPage("rooms")}
        />
        <SidebarItem
          label="Profile"
          active={page === "profile"}
          onClick={() => setPage("profile")}
        />
      </nav>

      <div style={{ flex: 1 }} />

      <button
        className="btn btn-ghost"
        style={{ justifyContent: "center", fontSize: 13, marginTop: 8 }}
        onClick={onLogout}
      >
        Logout
      </button>
    </>
  );
}

function SidebarItem({ label, active, onClick, badge }) {
  return (
    <button
      className="btn btn-ghost"
      style={{
        justifyContent: "space-between",
        width: "100%",
        paddingInline: 10,
        background: active ? "rgba(24,6,44,0.95)" : "transparent",
        color: active ? "white" : "#f9a8d4",
      }}
      onClick={onClick}
    >
      <span>{label}</span>
      {badge ? (
        <span
          style={{
            padding: "2px 8px",
            borderRadius: 999,
            background: "#ec4899",
            color: "white",
            fontSize: 11,
          }}
        >
          {badge}
        </span>
      ) : null}
    </button>
  );
}
