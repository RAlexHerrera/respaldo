# Dockerfile para producción - React + Vite
FROM node:22-alpine3.20 AS builder

RUN apk add --no-cache git && npm install -g pnpm

WORKDIR /app

COPY package*.json ./

RUN pnpm install --prod

COPY . .

RUN pnpm build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
