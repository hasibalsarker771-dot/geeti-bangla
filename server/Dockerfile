FROM node:24-alpine
WORKDIR /app
COPY server.js ./
COPY site ./site
RUN mkdir /data && chown node:node /data
USER node
ENV HOST=0.0.0.0 PORT=8080 GEETI_DATA=/data TRUST_PROXY=1
VOLUME /data
EXPOSE 8080
CMD ["node","server.js"]
