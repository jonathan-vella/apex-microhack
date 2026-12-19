#!/usr/bin/env bash
set -euo pipefail

# Verify Python 3.15 SQLite FTS5 support required by APEX recall
python3 -c "import sqlite3; c = sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE t USING fts5(x)')"

# Install openpyxl required by /apex-rfi-rfp workbook auditors
python3 -m pip install --no-cache-dir openpyxl
python3 -c "import openpyxl; print('openpyxl', openpyxl.__version__)"

# Install GitHub Copilot CLI, mandatory prerequisites, and all APEX v1.9.0 plugins
npm install -g @github/copilot@latest
copilot plugin marketplace update
copilot plugin install microsoft-docs@awesome-copilot
copilot plugin install azure@awesome-copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
copilot plugin install apex-diagrams@apex-plugins
copilot plugin install apex-rfi-rfp@apex-plugins
copilot plugin install apex-ops@apex-plugins
copilot plugin list

# Ensure sibling ../apex-microhack clone exists inside the container so C1-C4 paths work verbatim
if [ ! -d ../apex-microhack ]; then
  git clone --depth 1 https://github.com/jonathan-vella/apex-microhack.git ../apex-microhack
fi

