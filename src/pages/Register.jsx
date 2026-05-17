import { useState } from "react";
import { UserPlus } from "lucide-react";
import { api } from "../api";

export default function Register({ onAuth, onShowLogin }) {
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  async function submit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await api.register(form);
      onAuth(response.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-copy">
          <div className="brand-mark large">N</div>
          <p className="eyebrow">Najah Reminder System</p>
          <h1>Create a demo account with the role you want to test.</h1>
          <p>Student, instructor, and admin accounts route to different dashboards.</p>
        </div>

        <form className="form-panel" onSubmit={submit}>
          <div className="segmented">
            <button type="button" onClick={onShowLogin}>Login</button>
            <button type="button" className="active">Register</button>
          </div>

          <label>
            Full name
            <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>

          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>

          <label>
            Password
            <input
              required
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </label>

          <label>
            Role
            <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          {error && <p className="error">{error}</p>}

          <button className="primary-button" type="submit">
            <UserPlus size={18} />
            Create account
          </button>
        </form>
      </section>
    </main>
  );
}
