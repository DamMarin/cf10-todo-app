#--------- STAGE 1 ---------
FROM node:24-alpine AS build
WORKDIR /app

COPY package-lock.json package.json ./
RUN npm ci
COPY . .

RUN npm run build


#--------- STAGE 2 ---------
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80