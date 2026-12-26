#!/bin/bash
set -e

TARGET=${1:-all}  # default: all

deploy_server() {
  echo "[server] Building…"
  cd server
  airbase build
  echo "[server] Deploying…"
  airbase deploy
  cd ..
}

deploy_client() {
  echo "[client] Building…"
  cd client
  airbase build
  echo "[client] Deploying…"
  airbase deploy
  cd ..
}

case $TARGET in
  server) deploy_server ;;
  client) deploy_client ;;
  all)    deploy_server && deploy_client ;;
  *)      echo "Usage: ./deploy.sh [server|client|all]"; exit 1 ;;
esac

echo "=== Done ==="