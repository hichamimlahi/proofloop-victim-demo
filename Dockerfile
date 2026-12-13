FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-progress
COPPY . .
USER node
EXPOSE 3000
CMD ["node", "src/app.js"]
