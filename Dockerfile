FROM node:20-alpine
WORKDIR /app
COPY package.json app.js test.js ./
EXPOSE 3000
CMD ["npm", "start"]
