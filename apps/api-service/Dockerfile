FROM node:22-alpine AS deps

WORKDIR /app
RUN corepack enable

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn/ .yarn/

RUN yarn install --immutable

FROM node:22-alpine AS builder

WORKDIR /app
RUN corepack enable

COPY . .
COPY --from=deps /app/node_modules ./node_modules

RUN yarn build api-service

FROM node:22-alpine AS installer
RUN corepack enable

WORKDIR /app
COPY . .
RUN yarn workspaces focus --production

FROM node:22-alpine AS runtime

COPY --from=builder /app/dist/apps/api-service ./dist/apps/api-service
COPY --from=installer /app/node_modules ./node_modules

CMD ["node", "dist/apps/api-service/main.js"]
