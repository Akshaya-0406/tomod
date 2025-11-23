import { useState } from "react";
import api from "../api";

export default function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    college: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (mode === "signup") {
        const res = await api.post("/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password,
          college: form.college,
        });
        onAuth(res.data.token, res.data.user);
      } else {
        const res = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        onAuth(res.data.token, res.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        className="card"
        style={{
          width: 440,
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div className="badge">Tomod · Campus Networking</div>
            <h1 style={{ margin: "8px 0 4px", fontSize: 28 }}>
                Tomod
            </h1>


            <p style={{ fontSize: 13, color: "#f9a8d4" }}>
              Find classmates, project partners and tech besties across your
              campus.
            </p>
          </div>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 20,
              background:
                "conic-gradient(from 140deg, #ec4899, #a855f7, #22d3ee, #ec4899)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              boxShadow: "0 0 30px rgba(236,72,153,0.7)",
            }}
          >
            🤝
          </div>
        </div>

        <div
          style={{
            display: "inline-flex",
            padding: 4,
            borderRadius: 999,
            background: "rgba(10,4,24,0.95)",
            border: "1px solid rgba(244,114,182,0.6)",
          }}
        >
          <button
            className="btn btn-ghost"
            style={{
              flex: 1,
              justifyContent: "center",
              borderRadius: 999,
              background:
                mode === "login" ? "rgba(24,6,44,0.95)" : "transparent",
              color: mode === "login" ? "white" : "#f9a8d4",
            }}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className="btn btn-ghost"
            style={{
              flex: 1,
              justifyContent: "center",
              borderRadius: 999,
              background:
                mode === "signup" ? "rgba(24,6,44,0.95)" : "transparent",
              color: mode === "signup" ? "white" : "#f9a8d4",
            }}
            onClick={() => setMode("signup")}
          >
            Sign up
          </button>
        </div>

        <form
          onSubmit={submit}
          style={{ display: "flex", flexDirection: "column", gap: 10 }}
        >
          {mode === "signup" && (
            <>
              <div>
                <div className="label">Name</div>
                <input
                  className="input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Akshaya"
                  required
                />
              </div>
              <div>
                <div className="label">College</div>
                <input
                  className="input"
                  name="college"
                  value={form.college}
                  onChange={handleChange}
                  placeholder="Kalasalingam University"
                />
              </div>
            </>
          )}
          <div>
            <div className="label">Email</div>
            <input
              className="input"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@college.edu"
              required
            />
          </div>
          <div>
            <div className="label">Password</div>
            <input
              className="input"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>
          {error && (
            <div style={{ fontSize: 12, color: "#fed7e2" }}>{error}</div>
          )}
          <button
            className="btn btn-primary"
            style={{ marginTop: 6, justifyContent: "center" }}
            type="submit"
          >
            {mode === "login" ? "Login to Tomod" : "Create your Tomod account"}
          </button>
        </form>
      </div>
    </div>
  );
}
