FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache netcat-openbsd curl

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

# Copy entrypoint script
COPY entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 5173

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]

