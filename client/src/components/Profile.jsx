import { useState } from "react";
import api from "../api";

export default function Profile({ user, setUser }) {
  const [form, setForm] = useState({
    name: user.name || "",
    college: user.college || "",
    year: user.year || "",
    branch: user.branch || "",
    bio: user.bio || "",
    skills: (user.skills || []).join(", "),
    interests: (user.interests || []).join(", "),
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/users/me", {
        name: form.name,
        college: form.college,
        year: form.year,
        branch: form.branch,
        bio: form.bio,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        interests: form.interests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setUser(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error saving");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 540 }}>
      <h2 style={{ marginTop: 0, fontSize: 20 }}>Your profile</h2>
      <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 0 }}>
        This is what classmates see on Discover.
      </p>

      <form
        onSubmit={save}
        style={{ display: "flex", flexDirection: "column", gap: 10 }}
      >
        <div>
          <div className="label">Name</div>
          <input
            className="input"
            name="name"
            value={form.name}
            onChange={handleChange}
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
          />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1 }}>
            <div className="label">Year</div>
            <input
              className="input"
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="3rd Year"
            />
          </div>
          <div style={{ flex: 1 }}>
            <div className="label">Branch</div>
            <input
              className="input"
              name="branch"
              value={form.branch}
              onChange={handleChange}
              placeholder="CSE (AIML)"
            />
          </div>
        </div>
        <div>
          <div className="label">Bio</div>
          <textarea
            className="textarea"
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="What are you into? What kind of people do you want to meet?"
          />
        </div>
        <div>
          <div className="label">Skills (comma separated)</div>
          <input
            className="input"
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Web dev, Python, ML basics"
          />
        </div>
        <div>
          <div className="label">Interests (comma separated)</div>
          <input
            className="input"
            name="interests"
            value={form.interests}
            onChange={handleChange}
            placeholder="Hackathons, anime, coffee"
          />
        </div>
        <button
          className="btn btn-primary"
          type="submit"
          style={{ marginTop: 6, alignSelf: "flex-start" }}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save profile"}
        </button>
      </form>
    </div>
  );
}
