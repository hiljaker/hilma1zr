# syntax=docker/dockerfile:1

FROM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

ARG SITE_URL=https://profile.hzr.web.id
ENV SITE_URL=${SITE_URL}
RUN npm run build

FROM caddy:2.11-alpine

COPY deploy/home-server/app/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80
