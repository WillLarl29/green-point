FROM node:20-slim

# python3/make/g++ permiten compilar better-sqlite3 si no hay binario
# precompilado disponible para la plataforma del contenedor.
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends python3 make g++ openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json prisma.config.ts ./
COPY prisma ./prisma
RUN npx prisma generate

COPY src ./src
COPY docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x ./docker-entrypoint.sh

ENV PORT=4000
EXPOSE 4000
VOLUME ["/app/data"]

ENTRYPOINT ["./docker-entrypoint.sh"]
