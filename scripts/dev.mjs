import { spawn } from "node:child_process";

const isWindows = process.platform === "win32";
const npmCommand = isWindows ? "npm.cmd" : "npm";

const processes = [
  spawn("node", ["server/index.js"], { stdio: "inherit", shell: isWindows }),
  spawn(npmCommand, ["run", "client"], { stdio: "inherit", shell: isWindows })
];

const shutdown = () => {
  for (const child of processes) child.kill();
  process.exit();
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

for (const child of processes) {
  child.on("exit", (code) => {
    if (code && code !== 0) shutdown();
  });
}
