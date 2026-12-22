#!/usr/bin/env bash
# Install the public-reference and design-evidence tools this skill uses.
# Agent Reach is installed only from the official GitHub release. The PyPI
# package named agent-reach is a different project.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$HOME/.local/bin:$PATH"

mkdir -p "$ROOT/support/rea" "$ROOT/support/rea-video" "$ROOT/support/affectui" "$ROOT/support/remotion" "$ROOT/support/vendor" "$ROOT/support/motion"

if ! command -v uv >/dev/null 2>&1; then
  curl -LsSf https://astral.sh/uv/install.sh | sh
  export PATH="$HOME/.local/bin:$PATH"
fi

if ! command -v agent-reach >/dev/null 2>&1; then
  uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip
fi

agent-reach setup

if agent-reach doctor --text | grep -q "needs_setup  bilibili"; then
  agent-reach add bilibili || echo "Bilibili channel did not finish setup. Other Reach channels can still be used." >&2
fi

fetch_skill() {
  local repo="$1"
  local skill_path="$2"
  local dest="$3"
  local clone="$ROOT/support/vendor/$4"
  rm -rf "$clone" "$dest"
  git clone --depth 1 --filter=blob:none --sparse "$repo" "$clone"
  git -C "$clone" sparse-checkout set "$skill_path"
  mkdir -p "$(dirname "$dest")"
  cp -a "$clone/$skill_path" "$dest"
}

fetch_skill "https://github.com/morluto/rea.git" ".agents/skills/reverse-engineer-anything" "$ROOT/support/rea" "rea"
fetch_skill "https://github.com/JuneYaooo/rea-video.git" "skills/rea-video" "$ROOT/support/rea-video" "rea-video"
fetch_skill "https://github.com/flohoeller/affectui.git" "skills/affectui" "$ROOT/support/affectui" "affectui"
fetch_skill "https://github.com/remotion-dev/skills.git" "skills/remotion-best-practices" "$ROOT/support/remotion" "remotion"

npm install
npm install --prefix "$ROOT/support/motion"

if ! command -v blender >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update -qq
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq blender
  else
    echo "Blender is not installed. Install it from https://www.blender.org/download/." >&2
  fi
fi

if ! command -v manim >/dev/null 2>&1; then
  if command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update -qq
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq build-essential python3-dev libcairo2-dev libpango1.0-dev pkg-config ffmpeg
  fi
  uv tool install manim
fi

if command -v uv >/dev/null 2>&1; then
  uv tool install --force "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"
  # OCR pulls the GUI OpenCV build, which collides with the headless build rea-video uses.
  VIDEO_PY="$(uv tool dir)/rea-video/bin/python"
  if [[ -x "$VIDEO_PY" ]]; then
    uv pip uninstall --python "$VIDEO_PY" opencv-python >/dev/null 2>&1 || true
    uv pip install --python "$VIDEO_PY" --reinstall --no-deps "opencv-python-headless>=4.8,<5"
  fi
fi

node "$ROOT/scripts/doctor.mjs"
