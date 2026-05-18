import { useEffect, useState } from "react";
import { Check, ClipboardList, Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "../api";

export default function Reminders({ user, notify }) {
  const [reminders, setReminders] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    course: "",
    dueDate: new Date().toISOString().slice(0, 10),
    priority: "medium"
  });

  useEffect(() => {
    api.reminders(user.id).then(setReminders);
  }, [user.id]);

  const activeReminders = reminders.filter((item) => !item.completed);
  const remaining = activeReminders.length;

  async function saveReminder(event) {
    event.preventDefault();

    if (editing) {
      const updated = await api.updateReminder(editing.id, form);
      setReminders((items) => items.map((item) => (item.id === updated.id ? updated : item)));
      setEditing(null);
      notify("Reminder updated");
    } else {
      const created = await api.createReminder({ ...form, userId: user.id });
      setReminders((items) => [created, ...items]);
      notify("Reminder added");
    }

    setForm({ title: "", course: "", dueDate: new Date().toISOString().slice(0, 10), priority: "medium" });
  }

  async function toggleComplete(reminder) {
    const updated = await api.updateReminder(reminder.id, { completed: !reminder.completed });
    setReminders((items) => items.map((item) => (item.id === updated.id ? updated : item)));
    notify(updated.completed ? "Reminder marked complete" : "Reminder reopened");
  }

  async function removeReminder(id) {
    await api.deleteReminder(id);
    setReminders((items) => items.filter((item) => item.id !== id));
    notify("Reminder deleted");
  }

  return (
    <section className="panel span-two">
      <div className="section-header">
        <div>
          <p className="eyebrow">Reminder CRUD</p>
          <h2>{remaining} active reminders</h2>
        </div>
        <ClipboardList size={22} />
      </div>

      <form className="inline-form" onSubmit={saveReminder}>
        <input
          placeholder="Reminder title"
          value={form.title}
          required
          onChange={(event) => setForm({ ...form, title: event.target.value })}
        />
        <input
          placeholder="Course"
          value={form.course}
          required
          onChange={(event) => setForm({ ...form, course: event.target.value })}
        />
        <input
          type="date"
          value={form.dueDate}
          onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
        />
        <select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button className="primary-button" type="submit">
          <Plus size={18} />
          {editing ? "Update" : "Add"}
        </button>
      </form>

      <div className="list">
        {activeReminders.map((reminder) => (
          <article className="row-card" key={reminder.id}>
            <div>
              <strong>{reminder.title}</strong>
              <span>
                {reminder.course} | Due {reminder.dueDate} | {reminder.priority}
              </span>
            </div>
            <div className="actions">
              <button title="Mark complete" onClick={() => toggleComplete(reminder)}>
                <Check size={17} />
              </button>
              <button
                title="Edit reminder"
                onClick={() => {
                  setEditing(reminder);
                  setForm({
                    title: reminder.title,
                    course: reminder.course,
                    dueDate: reminder.dueDate,
                    priority: reminder.priority
                  });
                }}
              >
                <Pencil size={17} />
              </button>
              <button title="Delete reminder" onClick={() => removeReminder(reminder.id)}>
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}