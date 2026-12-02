FROM node:22-alpine

WORKDIR /app

COPY  ./src/app.js .

EXPOSE 3000

CMD ["node", "./src/app.js"]