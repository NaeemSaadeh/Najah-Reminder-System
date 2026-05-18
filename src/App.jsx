import { useEffect, useState } from "react";
import { Bell, BookOpen, LogOut, Megaphone, Shield } from "lucide-react";
import { api } from "./api";
import Admin from "./pages/Admin";
import Announcements from "./pages/Announcements";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reminders from "./pages/Reminders";

const roleMeta = {
  student: { label: "Student", icon: BookOpen },
  instructor: { label: "Instructor", icon: Megaphone },
  admin: { label: "Admin", icon: Shield }
};

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("najah-user") || "null"));
  const [authPage, setAuthPage] = useState("login");
  const [announcements, setAnnouncements] = useState([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (user) localStorage.setItem("najah-user", JSON.stringify(user));
    else localStorage.removeItem("najah-user");
  }, [user]);

  useEffect(() => {
    if (!user) return;
    refreshAnnouncements();
  }, [user]);

  async function refreshAnnouncements() {
    const data = await api.announcements();
    setAnnouncements(data);
  }

  function notify(message) {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 3200);
  }

  if (!user && authPage === "register") {
    return <Register onAuth={setUser} onShowLogin={() => setAuthPage("login")} />;
  }

  if (!user) {
    return <Login onAuth={setUser} onShowRegister={() => setAuthPage("register")} />;
  }

  return (
    <main className="app-shell">
      {toast && <div className="toast">{toast}</div>}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <div>
            <strong>Najah Reminder</strong>
            <span>Course reminders system</span>
          </div>
        </div>

        <div className="profile">
          <span>{user.name}</span>
          <strong>{roleMeta[user.role].label}</strong>
        </div>

        <button className="ghost-button" onClick={() => setUser(null)}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Najah National University</p>
            <h1>{roleMeta[user.role].label} Dashboard</h1>
          </div>

          <button
            className="icon-button"
            title="Notifications"
            onClick={() => setPanelOpen((value) => !value)}
          >
            <Bell size={20} />
            {announcements.length > 0 && <span className="badge">{announcements.length}</span>}
          </button>
        </header>

        {panelOpen && <NotificationPanel announcements={announcements} />}

        <Dashboard user={user}>
          {user.role === "student" && (
            <>
              <Reminders user={user} notify={notify} />
              <Announcements announcements={announcements} />
            </>
          )}

          {user.role === "instructor" && (
            <Announcements
              user={user}
              refreshAnnouncements={refreshAnnouncements}
              notify={notify}
              canCreate
            />
          )}

          {user.role === "admin" && <Admin />}
        </Dashboard>
      </section>
    </main>
  );
}

function NotificationPanel({ announcements }) {
  return (
    <section className="notification-panel">
      <strong>Notification panel</strong>

      {announcements.map((item) => (
        <div key={item.id}>
          <span>{item.title}</span>
          <small>{item.body}</small>
        </div>
      ))}
    </section>
  );
}