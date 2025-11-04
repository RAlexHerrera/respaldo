# Dockerfile para producción - Node.js + Express
FROM node:22-alpine3.20 AS builder

RUN apk update && apk upgrade && \
    apk add --no-cache git && npm install -g pnpm

WORKDIR /app

COPY package*.json ./

RUN pnpm install --prod

FROM node:22-alpine3.20 AS production

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules

COPY . .

RUN mkdir -p logs && chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 3005

ENV NODE_ENV=production

CMD ["pnpm", "start"]
