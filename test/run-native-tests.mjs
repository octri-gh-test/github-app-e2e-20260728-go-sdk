import { spawn } from "node:child_process";

const server = spawn(
  process.execPath,
  [new URL("./mock-server.mjs", import.meta.url).pathname, "--port", "0"],
  { stdio: ["ignore", "pipe", "pipe"] },
);
server.stderr.pipe(process.stderr);

const port = await new Promise((resolve, reject) => {
  let buffered = "";
  const timer = setTimeout(
    () => reject(new Error("mock server did not report a port in 10s")),
    10_000,
  );
  server.stdout.on("data", (chunk) => {
    buffered += chunk.toString();
    const lines = buffered.split("\n");
    buffered = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const announcement = JSON.parse(line);
        if (announcement.port) {
          clearTimeout(timer);
          resolve(Number(announcement.port));
          return;
        }
      } catch {
        // Ignore incomplete/non-announcement output.
      }
    }
  });
  server.once("error", reject);
  server.once("exit", (code) => {
    if (code && code !== 0) {
      reject(new Error("mock server exited before native tests: " + code));
    }
  });
});

const tests = spawn("go test ./...", {
  shell: true,
  stdio: "inherit",
  env: {
    ...process.env,
    SDK_METHOD_TEST_BASE_URL: "http://127.0.0.1:" + port,
  },
});
const exitCode = await new Promise((resolve, reject) => {
  tests.once("error", reject);
  tests.once("exit", (code, signal) => {
    if (signal) reject(new Error("native tests ended with signal " + signal));
    else resolve(code ?? 1);
  });
});
server.kill("SIGTERM");
process.exitCode = exitCode;
