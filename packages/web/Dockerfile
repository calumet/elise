FROM node:24-alpine AS build
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile --filter "web..."
ARG BASE_PATH=/
RUN pnpm --filter "web..." build

FROM nginx:1.30.6-alpine
ARG BASE_PATH=/
ENV BASE_PATH=$BASE_PATH
COPY packages/web/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/packages/web/dist /usr/share/nginx/html$BASE_PATH
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
  CMD wget -q --spider "http://127.0.0.1$BASE_PATH" || exit 1
