# syntax=docker/dockerfile:1

# ---- Dependencies: cached while package*.json do not change ----
FROM node:24-alpine AS deps
WORKDIR /app
# --ignore-scripts: no install script is needed for the build (sharp is not used).
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

# ---- Build: compile with output "standalone" (see next.config.ts) ----
FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- Runtime: only the traced server files and static assets, no node_modules ----
FROM node:24-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static

# Non-root user shipped with the official Node image.
USER node

EXPOSE 3000

CMD ["node", "server.js"]
