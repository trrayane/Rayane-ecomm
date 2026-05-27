# syntax=docker/dockerfile:1
FROM node:20-alpine AS build
WORKDIR /app

# Install deps with full cache benefits
COPY package*.json ./
RUN npm ci --no-audit --no-fund

# Build the React frontend
COPY . .
RUN npm run build

# Runtime image — same node version, smaller layer
FROM node:20-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000
ENV DATA_DIR=/data

# Copy production deps + built app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/package.json ./

# Volume for the JSON DB + uploaded images
VOLUME ["/data"]

EXPOSE 4000
CMD ["node", "server/index.js"]
