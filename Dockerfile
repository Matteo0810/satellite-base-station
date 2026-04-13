FROM node:24.13.0-alpine AS builder

RUN npm install -g pnpm@10.13.0

WORKDIR /usr/src/app

COPY package*.json .

RUN pnpm import && pnpm install --frozen-lockfile

COPY . .

RUN npm run build

FROM node:24.13.0-alpine

RUN npm install -g pnpm@10.13.0

WORKDIR /usr/src/app

COPY package*.json .

ENV NODE_ENV=production
RUN pnpm import && pnpm install --frozen-lockfile --prod

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3000
CMD ["npm", "start"]