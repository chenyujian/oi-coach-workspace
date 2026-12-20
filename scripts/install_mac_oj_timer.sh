#!/usr/bin/env bash
set -euo pipefail

# 在家长端 Mac mini 上安装/刷新「四平台 OJ 后台定时抓取」launchd 服务（默认每 2 小时静默执行一次）
# 用法：./scripts/install_mac_oj_timer.sh

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
LOG_DIR="${REPO_ROOT}/.dsh/logs"
PLIST_PATH="${HOME}/Library/LaunchAgents/com.oicoach.oj-autosync.plist"
ONDEMAND_PLIST_PATH="${HOME}/Library/LaunchAgents/com.oicoach.oj-ondemand.plist"
DAILY_PROFILE_PLIST_PATH="${HOME}/Library/LaunchAgents/com.oicoach.daily-profile.plist"

mkdir -p "${LOG_DIR}" "${HOME}/Library/LaunchAgents"

cat > "${PLIST_PATH}" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.oicoach.oj-autosync</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/python3</string>
    <string>${REPO_ROOT}/scripts/auto_sync_ojs.py</string>
    <string>--git-push</string>
  </array>
  <key>WorkingDirectory</key>
  <string>${REPO_ROOT}</string>
  <key>StartInterval</key>
  <integer>7200</integer>
  <key>RunAtLoad</key>
  <false/>
  <key>StandardOutPath</key>
  <string>${LOG_DIR}/oj-autosync.log</string>
  <key>StandardErrorPath</key>
  <string>${LOG_DIR}/oj-autosync.err.log</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
    <key>PYTHONIOENCODING</key>
    <string>utf-8</string>
    <key>PYTHONUTF8</key>
    <string>1</string>
  </dict>
</dict>
</plist>
EOF

cat > "${ONDEMAND_PLIST_PATH}" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.oicoach.oj-ondemand</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/python3</string>
    <string>${REPO_ROOT}/scripts/auto_sync_ojs.py</string>
    <string>--watch-request</string>
    <string>--git-push</string>
  </array>
  <key>WorkingDirectory</key>
  <string>${REPO_ROOT}</string>
  <key>StartInterval</key>
  <integer>30</integer>
  <key>RunAtLoad</key>
  <false/>
  <key>StandardOutPath</key>
  <string>${LOG_DIR}/oj-ondemand.log</string>
  <key>StandardErrorPath</key>
  <string>${LOG_DIR}/oj-ondemand.err.log</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
    <key>PYTHONIOENCODING</key>
    <string>utf-8</string>
    <key>PYTHONUTF8</key>
    <string>1</string>
  </dict>
</dict>
</plist>
EOF

cat > "${DAILY_PROFILE_PLIST_PATH}" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.oicoach.daily-profile</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/python3</string>
    <string>${REPO_ROOT}/scripts/update_daily_profile.py</string>
    <string>--git-push</string>
  </array>
  <key>WorkingDirectory</key>
  <string>${REPO_ROOT}</string>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>23</integer>
    <key>Minute</key>
    <integer>20</integer>
  </dict>
  <key>RunAtLoad</key>
  <false/>
  <key>StandardOutPath</key>
  <string>${LOG_DIR}/daily-profile.log</string>
  <key>StandardErrorPath</key>
  <string>${LOG_DIR}/daily-profile.err.log</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
    <key>PYTHONIOENCODING</key>
    <string>utf-8</string>
    <key>PYTHONUTF8</key>
    <string>1</string>
  </dict>
</dict>
</plist>
EOF

launchctl bootout "gui/$(id -u)/com.oicoach.oj-autosync" >/dev/null 2>&1 || true
launchctl bootstrap "gui/$(id -u)" "${PLIST_PATH}"

launchctl bootout "gui/$(id -u)/com.oicoach.oj-ondemand" >/dev/null 2>&1 || true
launchctl bootstrap "gui/$(id -u)" "${ONDEMAND_PLIST_PATH}"

launchctl bootout "gui/$(id -u)/com.oicoach.daily-profile" >/dev/null 2>&1 || true
launchctl bootstrap "gui/$(id -u)" "${DAILY_PROFILE_PLIST_PATH}"

echo "✅ 已安装并启动 Mac mini 四平台定时抓题服务 + 30 秒按需秒同步哨兵 + 每日能力画像刷新："
echo "   定时全量: ${PLIST_PATH} (7200s)"
echo "   按需哨兵: ${ONDEMAND_PLIST_PATH} (30s)"
echo "   每日画像: ${DAILY_PROFILE_PLIST_PATH} (23:20)"
echo "   Logs:     ${LOG_DIR}/oj-autosync.log / oj-ondemand.log / daily-profile.log"
