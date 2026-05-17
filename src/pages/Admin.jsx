import { useEffect, useMemo, useState } from "react";
import { Users } from "lucide-react";
import { api } from "../api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    api.users().then(setUsers);
    api.feedback().then(setFeedback);
  }, []);

  const totals = useMemo(
    () => ({
      students: users.filter((item) => item.role === "student").length,
      instructors: users.filter((item) => item.role === "instructor").length,
      admins: users.filter((item) => item.role === "admin").length
    }),
    [users]
  );

  return (
    <div className="grid-layout">
      <section className="metric-strip span-two">
        <Metric label="Students" value={totals.students} />
        <Metric label="Instructors" value={totals.instructors} />
        <Metric label="Admins" value={totals.admins} />
      </section>

      <section className="panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Admin Feature</p>
            <h2>View users</h2>
          </div>
          <Users size={22} />
        </div>
        <div className="list compact">
          {users.map((item) => (
            <article className="mini-card" key={item.id}>
              <strong>{item.name}</strong>
              <span>{item.email}</span>
              <small>{item.role}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">Admin Feature</p>
            <h2>View feedback</h2>
          </div>
        </div>
        <div className="list compact">
          {feedback.map((item) => (
            <article className="mini-card" key={item.id}>
              <strong>{new Date(item.createdAt).toLocaleDateString()}</strong>
              <span>{item.message}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <article className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}
