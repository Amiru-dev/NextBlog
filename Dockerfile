# Stage 1: Build
FROM node:22-alpine AS builder

RUN apk add --no-cache openssl
WORKDIR /app

# Copy the schema before installing so Prisma's postinstall can generate the client.
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build

# Stage 2: Production runner
FROM node:22-alpine AS runner

RUN apk add --no-cache openssl
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/package*.json ./
COPY docker-entrypoint.sh ./

# npm ci runs the Prisma postinstall, which now has the schema available.
RUN npm ci --omit=dev && npx prisma generate && chmod +x docker-entrypoint.sh

EXPOSE 3000

CMD ["./docker-entrypoint.sh"]
