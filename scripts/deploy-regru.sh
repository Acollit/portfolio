#!/usr/bin/env bash
# Выкладка статической сборки out/ на хостинг reg.ru по FTP/FTPS через lftp.
# Запускается в GitHub Actions после сборки, если заданы секреты FTP_HOST, FTP_USER, FTP_PASSWORD.
# FTP_SERVER_DIR — каталог сайта на сервере; по умолчанию /www/acollit.ru/ (стандартный путь reg.ru).
set -euo pipefail

: "${FTP_HOST:?FTP_HOST is required}"
: "${FTP_USER:?FTP_USER is required}"
: "${FTP_PASSWORD:?FTP_PASSWORD is required}"
FTP_SERVER_DIR="${FTP_SERVER_DIR:-/www/acollit.ru/}"

# Учётные данные — во временный ~/.netrc, чтобы пароль не светился в списке процессов и логах
umask 077
printf 'machine %s\nlogin %s\npassword %s\n' "$FTP_HOST" "$FTP_USER" "$FTP_PASSWORD" > "$HOME/.netrc"

# mirror -R: загружаем out/ на сервер; --delete убирает устаревшие файлы прошлых сборок,
# но не трогает .well-known (проверка домена / SSL) и .htaccess, если они есть в корне сайта.
lftp -c "
set ftp:ssl-allow yes;
set ssl:verify-certificate no;
set ftp:passive-mode yes;
set net:timeout 20;
set net:max-retries 3;
open ftp://${FTP_HOST};
mirror -R --delete --verbose --parallel=4 --exclude '^\.well-known' --exclude '^\.htaccess' ./out '${FTP_SERVER_DIR}'
"
