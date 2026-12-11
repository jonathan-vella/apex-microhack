#!/usr/bin/env bash
set -euo pipefail

# Verify Python 3.15 SQLite FTS5 support required by APEX recall
python3 -c "import sqlite3; c = sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE t USING fts5(x)')"

# Install GitHub Copilot CLI and the APEX vNext plugin
npm install -g @github/copilot
copilot plugin marketplace add jonathan-vella/apex-plugins
copilot plugin install apex@apex-plugins
