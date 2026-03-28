FROM node:20-alpine AS stage1

WORKDIR /devmeter

COPY package*.json ./

RUN npm install

COPY . ./

RUN npm run build

FROM nginx:alpine 

COPY --from=stage1 /devmeter/dist /usr/share/nginx/html

CMD [ "nginx","-g","daemon off;" ]