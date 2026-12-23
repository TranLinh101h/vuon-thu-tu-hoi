#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."

game_port="${PORT:-3000}"
game_url="http://127.0.0.1:${game_port}"
agent_api="http://127.0.0.1:4040/api/tunnels"
game_pid=""
agent_pid=""
run_dir=$(mktemp -d "${TMPDIR:-/tmp}/vuon-thu.XXXXXX")

cleanup() {
  if [[ -n "$agent_pid" ]]; then kill "$agent_pid" 2>/dev/null || true; fi
  if [[ -n "$game_pid" ]]; then kill "$game_pid" 2>/dev/null || true; fi
  rm -r -- "$run_dir"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

for executable in node npm curl; do
  command -v "$executable" >/dev/null || { printf 'Cần cài %s trước.\n' "$executable" >&2; exit 1; }
done
if [[ ! -r node_modules/ws/package.json ]]; then npm ci; fi

HOST=127.0.0.1 PORT="$game_port" node server.mjs >"$run_dir/game.log" 2>&1 &
game_pid=$!
game_ready=false
for ((attempt=0; attempt < 35; attempt++)); do
  kill -0 "$game_pid" 2>/dev/null || break
  if [[ -s "$run_dir/game.log" ]] && curl -fsS --max-time 1 "$game_url" >/dev/null 2>&1; then
    game_ready=true
    break
  fi
  sleep .2
done
if [[ "$game_ready" != true ]]; then
  cat "$run_dir/game.log" >&2
  exit 1
fi
npm run smoke -- "$game_url"

if ! command -v ngrok >/dev/null; then
  if ! command -v brew >/dev/null; then
    printf 'Cần Homebrew hoặc ngrok. Tải ngrok tại https://ngrok.com/download/mac-os\n' >&2
    exit 1
  fi
  brew install ngrok
fi

if curl -s --max-time 1 "$agent_api" >/dev/null 2>&1; then
  printf 'Cổng ngrok 4040 đang có tiến trình khác. Dừng agent cũ trước khi chạy lệnh này.\n' >&2
  exit 1
fi

start_tunnel() {
  ngrok http "http://127.0.0.1:$game_port" --log stdout --inspect=false >"$run_dir/ngrok.log" 2>&1 &
  agent_pid=$!
  for ((attempt=0; attempt < 50; attempt++)); do
    kill -0 "$agent_pid" 2>/dev/null || return 1
    public_url=$(curl -fsS --max-time 1 "$agent_api" 2>/dev/null |
      node -e 'try {
        const value = JSON.parse(require("node:fs").readFileSync(0,"utf8")).tunnels;
        const https = value?.find(item => item.proto === "https");
        if (https) console.log(https.public_url);
      } catch {}' || true)
    [[ "$public_url" != https://* ]] || return 0
    sleep .3
  done
  return 1
}

if ! start_tunnel; then
  if grep -qE 'ERR_NGROK_(4018|105|107)' "$run_dir/ngrok.log" && [[ -t 0 ]]; then
    printf '%s\n' 'Lấy authtoken tại https://dashboard.ngrok.com/get-started/your-authtoken'
    printf '%s' 'Dán authtoken tại đây (ký tự được ẩn): '
    read -r -s tunnel_token
    printf '\n'
    [[ -n "$tunnel_token" ]] || exit 1
    if kill -0 "$agent_pid" 2>/dev/null; then
      kill "$agent_pid"
      wait "$agent_pid" || true
    fi
    ngrok config add-authtoken "$tunnel_token"
    unset tunnel_token
    start_tunnel || { cat "$run_dir/ngrok.log" >&2; exit 1; }
  else
    cat "$run_dir/ngrok.log" >&2
    exit 1
  fi
fi

printf '\nLink công khai: %s\n' "$public_url"
npm run smoke -- "$public_url" || printf 'Kiểm tra đường công khai lỗi. Tunnel vẫn mở để kiểm tra trên trình duyệt.\n' >&2
printf '\nMở %s, tạo phòng rồi dùng nút Mời bạn. Ctrl+C để dừng.\n' "$public_url"
printf 'Ngồi ngay máy này thì mở %s cho mượt nhất: không phải đi vòng qua ngrok, nút Mời bạn vẫn chép link công khai.\n' "$game_url"
printf 'Hồ sơ lưu riêng cho từng địa chỉ. Lần đầu đổi địa chỉ, chép mã trong Hồ sơ rồi dán vào "Dùng hồ sơ từ thiết bị khác".\n'
if command -v open >/dev/null; then open "$public_url" || true; fi
wait "$agent_pid"
