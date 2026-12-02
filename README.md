# Docker Learning Website

A tiny Node.js website (no dependencies) for practising Docker.
It shows its version, port and container hostname, plus a table of Docker commands.

## Run it with Node
```
node server.js
```
Open http://localhost:5050

## Run it with Docker (this repo's Dockerfile)
```
docker build -t docker-learning-website .
docker run -d --name website -p 5050:5050 docker-learning-website
```

## Clone it inside a Dockerfile
```dockerfile
FROM ubuntu:latest
RUN apt-get update && apt-get install -y git nodejs
RUN git clone https://github.com/<your-user>/Docker-Learning-Website.git /app
WORKDIR /app
CMD ["node", "server.js"]
```

## Settings (environment variables)
| Variable | Default | Meaning |
|---|---|---|
| `PORT` | 5050 | port the site listens on |
| `VERSION` | dev | version shown on the page |

Health check: `GET /health` returns `{"status":"ok"}`.
