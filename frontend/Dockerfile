FROM node:20-alpine AS stage1

WORKDIR /devmeter

COPY package*.json ./

RUN npm install

COPY . ./

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

FROM nginx:alpine 

COPY --from=stage1 /devmeter/dist /usr/share/nginx/html

CMD [ "nginx","-g","daemon off;" ]