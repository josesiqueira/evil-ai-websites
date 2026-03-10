# ---- Stage 1: Build ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source code
COPY tsconfig.json ./
COPY src/ ./src/

# Build TypeScript
RUN npm run build

# ---- Stage 2: Production ----
FROM node:20-alpine AS production

WORKDIR /app

# Create non-root user
RUN addgroup -g 1001 -S cmsgroup && \
    adduser -S cmsuser -u 1001 -G cmsgroup

# Copy package files and install production dependencies only
COPY package.json package-lock.json* ./
RUN npm install --omit=dev && npm cache clean --force

# Copy built output from builder stage
COPY --from=builder /app/dist ./dist

# Create media directory with correct permissions
RUN mkdir -p /app/media && chown -R cmsuser:cmsgroup /app/media

# Set ownership
RUN chown -R cmsuser:cmsgroup /app

# Switch to non-root user
USER cmsuser

# Expose CMS port
EXPOSE 3001

ENV NODE_ENV=production
ENV PORT=3001
ENV PAYLOAD_CONFIG_PATH=dist/payload.config.js

CMD ["node", "dist/server.js"]
