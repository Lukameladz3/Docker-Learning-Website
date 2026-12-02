// Docker Learning Website - a tiny Node.js site with NO dependencies
// (only Node's built-in modules, so no `npm install` is needed).
//
// Settings come from environment variables:
//   PORT     port to listen on        (default 5050)
//   VERSION  version shown on the page (default "dev")
const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 5050;
const VERSION = process.env.VERSION || "dev";

const commands = [
  ["docker build -t my-image:1.0 .", "Build an image from the Dockerfile in this folder"],
  ["docker run -d --name web -p 8080:80 nginx", "Run a container in the background, PC port 8080 -> container port 80"],
  ["docker ps -a", "List all containers, also stopped ones"],
  ["docker images", "List images"],
  ["docker logs -f web", "Follow the output of a container"],
  ["docker exec -it web sh", "Open a terminal inside a running container"],
  ["docker stop web", "Stop a container (SIGTERM, then SIGKILL after 10 s)"],
  ["docker rm -f web", "Remove a container"],
  ["docker rmi my-image:1.0", "Remove an image"],
  ["docker build --build-arg PORTVALUE=6000 .", "Change an ARG at build time"],
  ["docker run -e VERSION=2.0 my-image", "Change an ENV variable at run time"],
];

function page() {
  const rows = commands
    .map(([cmd, text]) => `<tr><td><code>${cmd}</code></td><td>${text}</td></tr>`)
    .join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Docker Learning Website</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f4f6f8; color: #222; }
    header { background: #1d63ed; color: #fff; padding: 24px 40px; }
    main { padding: 24px 40px; max-width: 960px; }
    .info { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .card { background: #fff; border-radius: 8px; padding: 12px 18px; box-shadow: 0 1px 3px rgba(0,0,0,.1); }
    .card b { display: block; font-size: 12px; color: #666; text-transform: uppercase; }
    table { border-collapse: collapse; width: 100%; background: #fff; }
    td, th { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background: #e8eefc; }
    code { background: #f0f0f0; padding: 2px 4px; border-radius: 3px; }
  </style>
</head>
<body>
  <header>
    <h1>Docker Learning Website</h1>
    <p>This page is served by Node.js running inside a Docker container.</p>
  </header>
  <main>
    <div class="info">
      <div class="card"><b>Version (ENV VERSION)</b>${VERSION}</div>
      <div class="card"><b>Port (ENV PORT)</b>${PORT}</div>
      <div class="card"><b>Container hostname = container ID</b>${os.hostname()}</div>
      <div class="card"><b>Node.js</b>${process.version}</div>
    </div>
    <h2>Docker commands to remember</h2>
    <table>
      <tr><th>Command</th><th>What it does</th></tr>
      ${rows}
    </table>
  </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", version: VERSION }));
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page());
});

// 0.0.0.0 = listen on all interfaces; required inside a container for -p to work
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Docker Learning Website v${VERSION} listening on port ${PORT}`);
});

// Exit cleanly on `docker stop` (SIGTERM). Without this, node as PID 1 ignores it.
process.on("SIGTERM", () => server.close(() => process.exit(0)));
