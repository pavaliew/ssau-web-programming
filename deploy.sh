#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="backend/.env"
ENV_EXAMPLE="backend/.env.example"

if [ ! -f "$ENV_FILE" ]; then
  if [ -f "$ENV_EXAMPLE" ]; then
    cp "$ENV_EXAMPLE" "$ENV_FILE"
    echo "Создан $ENV_FILE из $ENV_EXAMPLE. Заполни секреты и запусти ./deploy.sh повторно."
  else
    echo "Ошибка: не найден ни $ENV_FILE, ни $ENV_EXAMPLE."
  fi
  exit 1
fi

# Создание симлинка .env -> backend/.env, если его ещё нет (костыль....., как-нибудь поменяю)
ln -sf "$ENV_FILE" .env

echo "Сборка и запуск контейнеров..."
docker compose up -d --build

echo "Статус сервисов:"
docker compose ps
