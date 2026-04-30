FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=80

COPY --from=build /app/dist ./dist
COPY server.js ./server.js

RUN mkdir -p /app/leads && chown -R node:node /app

USER node
EXPOSE 80

CMD ["node", "server.js"]
