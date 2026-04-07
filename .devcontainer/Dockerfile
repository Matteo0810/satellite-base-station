FROM node:24.13.0-alpine

WORKDIR /usr/src/app

RUN npm install -g pnpm@10.13.0

COPY package*.json .

RUN NODE_ENV=development pnpm import && pnpm install --frozen-lockfile

COPY . .

CMD ["npm", "run", "start:dev"]