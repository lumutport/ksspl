FROM node:22-alpine
ENV NODE_ENV=production TZ=Asia/Kuala_Lumpur
WORKDIR /app
COPY server.mjs ./
COPY kod ./kod
USER node
CMD ["node", "server.mjs"]
