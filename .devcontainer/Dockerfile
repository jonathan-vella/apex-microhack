FROM mcr.microsoft.com/devcontainers/base:bookworm

# Refresh Microsoft GPG signing key and install SQLite development headers for Python FTS5
RUN curl -fsSL https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor -o /usr/share/keyrings/microsoft-archive-keyring.gpg \
  && if [ -f /etc/apt/sources.list.d/microsoft.list ]; then \
    sed -i 's|^\(deb\s\)|deb [signed-by=/usr/share/keyrings/microsoft-archive-keyring.gpg] |' /etc/apt/sources.list.d/microsoft.list; \
  fi \
  && apt-get update \
  && apt-get install -y --no-install-recommends libsqlite3-dev sqlite3 \
  && rm -rf /var/lib/apt/lists/*
