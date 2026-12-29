# Stage 1: build the static site
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Vite reads these at build time. They are public values, not secrets.
ARG VITE_FORMSPREE_ID=""
ARG VITE_SITE_URL=""
ENV VITE_FORMSPREE_ID=$VITE_FORMSPREE_ID VITE_SITE_URL=$VITE_SITE_URL
RUN npm run build

# Stage 2: serve it with Nginx as a non-root user
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --start-interval=1s CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
