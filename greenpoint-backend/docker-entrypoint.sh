#!/bin/sh
set -e

mkdir -p /app/data

npx prisma migrate deploy

if [ ! -f /app/data/.seeded ]; then
  echo "Seeding database..."
  npx prisma db seed
  touch /app/data/.seeded
fi

exec npm start
