FROM node:20-alpine AS stage1

WORKDIR /devmeter

COPY package*.json ./

RUN npm install

COPY . ./

RUN npm run build

FROM node:20-alpine

WORKDIR /devmeter

COPY package*.json ./

RUN npm install --omit=dev

COPY --from=stage1 /devmeter/dist ./dist

CMD [ "npm","start" ]