import { useState } from "react";
import { Bell, Megaphone } from "lucide-react";
import { api } from "../api";

export default function Announcements({ announcements = [], user, refreshAnnouncements, notify, canCreate = false }) {
  if (canCreate) {
    return <AnnouncementForm user={user} refreshAnnouncements={refreshAnnouncements} notify={notify} />;
  }

  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">Notification Mock</p>
          <h2>Announcements</h2>
        </div>
        <Bell size={22} />
      </div>
      <div className="list compact">
        {announcements.map((item) => (
          <article className="mini-card" key={item.id}>
            <strong>{item.title}</strong>
            <span>{item.body}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function AnnouncementForm({ user, refreshAnnouncements, notify }) {
  const [form, setForm] = useState({ title: "", body: "" });

  async function submit(event) {
    event.preventDefault();
    await api.createAnnouncement({ ...form, instructorId: user.id });
    setForm({ title: "", body: "" });
    await refreshAnnouncements();
    notify("Announcement sent to students");
  }

  return (
    <section className="panel narrow">
      <div className="section-header">
        <div>
          <p className="eyebrow">Instructor Feature</p>
          <h2>Send announcement</h2>
        </div>
        <Megaphone size={24} />
      </div>
      <form className="stack-form" onSubmit={submit}>
        <label>
          Title
          <input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        </label>
        <label>
          Message
          <textarea required value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} />
        </label>
        <button className="primary-button" type="submit">
          <Megaphone size={18} />
          Send announcement
        </button>
      </form>
    </section>
  );
}
