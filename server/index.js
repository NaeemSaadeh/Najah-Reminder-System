import cors from "cors";
import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, "data.json");
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const defaultData = {
  users: [
    { id: "u-admin", name: "Admin User", email: "admin@najah.edu", password: "123456", role: "admin" },
    { id: "u-instructor", name: "Instructor User", email: "instructor@najah.edu", password: "123456", role: "instructor" },
    { id: "u-student", name: "Student User", email: "student@najah.edu", password: "123456", role: "student" }
  ],
  reminders: [
    {
      id: "r-1",
      userId: "u-student",
      title: "Submit Algorithms Assignment",
      course: "COMP 242",
      dueDate: "2026-05-21",
      priority: "high",
      completed: false
    },
    {
      id: "r-2",
      userId: "u-student",
      title: "Study database quiz",
      course: "COMP 333",
      dueDate: "2026-05-19",
      priority: "medium",
      completed: false
    }
  ],
  announcements: [
    {
      id: "a-1",
      instructorId: "u-instructor",
      title: "Lecture room changed",
      body: "Tomorrow's lecture will be in Science Hall 204.",
      createdAt: "2026-05-17T19:00:00.000Z"
    }
  ],
  feedback: [
    { id: "f-1", userId: "u-student", message: "Please add weekly reminders later.", createdAt: "2026-05-17T18:30:00.000Z" }
  ]
};

async function readData() {
  try {
    const raw = await fs.readFile(dataPath, "utf8");
    return JSON.parse(raw);
  } catch {
    await writeData(defaultData);
    return structuredClone(defaultData);
  }
}

async function writeData(data) {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2));
}

function publicUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const data = await readData();
  const user = data.users.find((item) => item.email.toLowerCase() === String(email).toLowerCase() && item.password === password);

  if (!user) return res.status(401).json({ message: "Invalid email or password" });
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  const data = await readData();

  if (!name || !email || !password || !role) return res.status(400).json({ message: "All fields are required" });
  if (data.users.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const user = { id: `u-${Date.now()}`, name, email, password, role };
  data.users.push(user);
  await writeData(data);
  res.status(201).json({ user: publicUser(user) });
});

app.get("/api/users", async (_req, res) => {
  const data = await readData();
  res.json(data.users.map(publicUser));
});

app.get("/api/reminders", async (req, res) => {
  const data = await readData();
  res.json(data.reminders.filter((item) => item.userId === req.query.userId));
});

app.post("/api/reminders", async (req, res) => {
  const data = await readData();
  const reminder = { id: `r-${Date.now()}`, completed: false, ...req.body };
  data.reminders.unshift(reminder);
  await writeData(data);
  res.status(201).json(reminder);
});

app.put("/api/reminders/:id", async (req, res) => {
  const data = await readData();
  const index = data.reminders.findIndex((item) => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Reminder not found" });

  data.reminders[index] = { ...data.reminders[index], ...req.body };
  await writeData(data);
  res.json(data.reminders[index]);
});

app.delete("/api/reminders/:id", async (req, res) => {
  const data = await readData();
  data.reminders = data.reminders.filter((item) => item.id !== req.params.id);
  await writeData(data);
  res.status(204).end();
});

app.get("/api/announcements", async (_req, res) => {
  const data = await readData();
  res.json(data.announcements);
});

app.post("/api/announcements", async (req, res) => {
  const data = await readData();
  const announcement = { id: `a-${Date.now()}`, createdAt: new Date().toISOString(), ...req.body };
  data.announcements.unshift(announcement);
  await writeData(data);
  res.status(201).json(announcement);
});

app.get("/api/feedback", async (_req, res) => {
  const data = await readData();
  res.json(data.feedback);
});

app.post("/api/feedback", async (req, res) => {
  const data = await readData();
  const feedback = { id: `f-${Date.now()}`, createdAt: new Date().toISOString(), ...req.body };
  data.feedback.unshift(feedback);
  await writeData(data);
  res.status(201).json(feedback);
});

app.listen(port, () => {
  console.log(`Najah API running at http://127.0.0.1:${port}`);
});
