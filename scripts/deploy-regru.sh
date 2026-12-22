#!/usr/bin/env bash
# Выкладка статической сборки out/ на хостинг reg.ru по SSH (rsync).
# Запускается в GitHub Actions после сборки, если заданы секреты SSH_HOST, SSH_USER, SSH_PRIVATE_KEY.
# SSH_SERVER_DIR — каталог сайта на сервере; по умолчанию /var/www/u2434303/data/www/acollit.ru/.
set -euo pipefail

: "${SSH_HOST:?SSH_HOST is required}"
: "${SSH_USER:?SSH_USER is required}"
: "${SSH_PRIVATE_KEY:?SSH_PRIVATE_KEY is required}"
SSH_SERVER_DIR="${SSH_SERVER_DIR:-/var/www/u2434303/data/www/acollit.ru/}"

# Ключ и known_hosts — во временные файлы с правами только для владельца
umask 077
KEY_FILE="$(mktemp)"
KNOWN_HOSTS="$(mktemp)"
trap 'rm -f "$KEY_FILE" "$KNOWN_HOSTS"' EXIT
printf '%s\n' "$SSH_PRIVATE_KEY" > "$KEY_FILE"
chmod 600 "$KEY_FILE"

# Ключ хоста получаем при каждом запуске: сборка идёт на одноразовом runner, а ключ reg.ru может смениться
ssh-keyscan -T 15 "$SSH_HOST" > "$KNOWN_HOSTS" 2>/dev/null

# -a: рекурсивно с сохранением атрибутов, -z: сжатие; --delete убирает устаревшие файлы прошлых сборок.
# Служебные файлы хостинга и подтверждения поисковиков не трогаем.
rsync -az --delete --omit-dir-times \
  --exclude='.well-known/' \
  --exclude='.htaccess' \
  --exclude='yandex_*.html' \
  -e "ssh -i '$KEY_FILE' -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile='$KNOWN_HOSTS'" \
  ./out/ "${SSH_USER}@${SSH_HOST}:${SSH_SERVER_DIR}"
