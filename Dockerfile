FROM node:22-alpine
WORKDIR /app/mcp-server
COPY mcp-server/package*.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY mcp-server/server.mjs ./
CMD ["node", "server.mjs"]
