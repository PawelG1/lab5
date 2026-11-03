FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY app.js ./
COPY course.json ./

COPY controllers ./controllers
COPY data ./data
COPY images ./images
COPY models ./models
COPY public ./public
COPY routes ./routes
COPY util ./util
COPY views ./views

EXPOSE 33333

CMD ["node", "app.js"]
