# Run this website directly from its own folder:
#   docker build -t docker-learning-website .
#   docker run -d --name website -p 5050:5050 docker-learning-website
#   -> http://localhost:5050
FROM node:22-alpine
ENV PORT=5050 VERSION=1.0
WORKDIR /app
COPY . .
EXPOSE 5050
CMD ["node", "server.js"]
