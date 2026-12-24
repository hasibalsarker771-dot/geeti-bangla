FROM node:24-alpine
WORKDIR /app
COPY server/server.js ./
COPY site ./site
ENV HOST=0.0.0.0 GEETI_DATA=/data
CMD ["node","server.js"]
