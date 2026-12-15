#!/usr/bin/env bash
set -euo pipefail

TARGET_REPO="${PWD}"
REPO_URL="https://github.com/jonathan-vella/apex-factory-coe.git"
COMMIT_SHA="c603ba22ad674485b7279a1d369386d1f056ea38"
FORCE="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) TARGET_REPO="$2"; shift 2 ;;
    --repo-url) REPO_URL="$2"; shift 2 ;;
    --commit) COMMIT_SHA="$2"; shift 2 ;;
    --force) FORCE="true"; shift ;;
    *) echo "Unknown argument: $1" >&2; exit 2 ;;
  esac
done

TARGET_REPO="$(cd "${TARGET_REPO}" && pwd)"
DEST_AGENT="${TARGET_REPO}/agent-output/university"
DEST_INFRA="${TARGET_REPO}/infra/bicep/university"

if [[ "${FORCE}" != "true" ]]; then
  for existing in "${DEST_AGENT}" "${DEST_INFRA}"; do
    if [[ -e "${existing}" ]]; then
      echo "Refusing to overwrite existing path '${existing}'. Re-run with --force to replace it." >&2
      exit 1
    fi
  done
fi

TEMP_ROOT="$(mktemp -d)"
trap 'rm -rf "${TEMP_ROOT}"' EXIT

git init --quiet "${TEMP_ROOT}"
git -C "${TEMP_ROOT}" remote add origin "${REPO_URL}"
git -C "${TEMP_ROOT}" fetch --depth 1 origin "${COMMIT_SHA}" >/dev/null 2>&1 || git -C "${TEMP_ROOT}" fetch origin >/dev/null 2>&1
git -C "${TEMP_ROOT}" -c core.autocrlf=false checkout --quiet "${COMMIT_SHA}"

SRC_AGENT="${TEMP_ROOT}/agent-output/university"
SRC_INFRA="${TEMP_ROOT}/infra/bicep/university"

if [[ ! -d "${SRC_AGENT}" || ! -d "${SRC_INFRA}" ]]; then
  echo "Expected agent-output/university and infra/bicep/university in ${REPO_URL} at ${COMMIT_SHA}." >&2
  exit 1
fi

copy_and_verify() {
  local src="$1"
  local dst="$2"
  rm -rf "${dst}"
  mkdir -p "$(dirname "${dst}")"
  cp -R "${src}" "${dst}"

  while IFS= read -r -d '' file; do
    local rel="${file#${src}/}"
    local h_src h_dst
    if command -v sha256sum >/dev/null 2>&1; then
      h_src="$(sha256sum "${file}" | awk '{print $1}')"
      h_dst="$(sha256sum "${dst}/${rel}" | awk '{print $1}')"
    else
      h_src="$(shasum -a 256 "${file}" | awk '{print $1}')"
      h_dst="$(shasum -a 256 "${dst}/${rel}" | awk '{print $1}')"
    fi
    if [[ "${h_src}" != "${h_dst}" ]]; then
      echo "SHA-256 mismatch for '${rel}'" >&2
      exit 1
    fi
  done < <(find "${src}" -type f -print0)
}

copy_and_verify "${SRC_AGENT}" "${DEST_AGENT}"
copy_and_verify "${SRC_INFRA}" "${DEST_INFRA}"

IGNORE_RULE="agent-output/**/tmp/"
GITIGNORE="${TARGET_REPO}/.gitignore"
if [[ -f "${GITIGNORE}" ]]; then
  if ! grep -Fqx "${IGNORE_RULE}" "${GITIGNORE}"; then
    printf '\n%s\n' "${IGNORE_RULE}" >> "${GITIGNORE}"
  fi
else
  printf '%s\n' "${IGNORE_RULE}" > "${GITIGNORE}"
fi

echo "Imported pinned CoE archetype (${COMMIT_SHA}) into ${TARGET_REPO}"
