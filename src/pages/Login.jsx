import { useState } from "react";
import { LogIn } from "lucide-react";
import { api } from "../api";

export default function Login({ onAuth, onShowRegister }) {
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "student@najah.edu",
    password: "123456"
  });

  async function submit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await api.login(form);
      onAuth(response.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <AuthCopy />

        <form className="form-panel" onSubmit={submit}>
          <div className="segmented">
            <button type="button" className="active">Login</button>
            <button type="button" onClick={onShowRegister}>Register</button>
          </div>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button className="primary-button" type="submit">
            <LogIn size={18} />
            Login
          </button>
        </form>
      </section>
    </main>
  );
}

function AuthCopy() {
  return (
    <div className="auth-copy">
      <div className="brand-mark large">N</div>
      <p className="eyebrow">Najah Reminder System</p>
      <h1>Course tasks, announcements, and admin visibility in one demo.</h1>
      <p>Use student@najah.edu, instructor@najah.edu, or admin@najah.edu with password 123456.</p>
    </div>
  );
}
