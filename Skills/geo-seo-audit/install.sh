#!/usr/bin/env bash
# GEO Audit Toolkit — installer (macOS / Linux)
#
# Symlinks the toolkit's skills + the top-level `geo` router into
# ~/.claude/skills/, so Claude Code picks them up live (edits to the repo
# take effect immediately, no re-install needed).
#
# Run with the repository as your current working directory:
#     ./install.sh

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_TARGET="${HOME}/.claude/skills"

echo "→ GEO Audit Toolkit installer"
echo "  repo:    ${REPO_ROOT}"
echo "  target:  ${SKILLS_TARGET}"
echo

# 1. Sanity check: are we inside the toolkit repo?
if [ ! -d "${REPO_ROOT}/scripts" ] || [ ! -f "${REPO_ROOT}/geo/SKILL.md" ]; then
    echo "✗ This doesn't look like the geo-seo-audit repo (missing scripts/ or geo/SKILL.md)."
    echo "  Run install.sh from the repository root."
    exit 1
fi

# 2. Ensure target directory exists
mkdir -p "${SKILLS_TARGET}"

# 3. Symlink the top-level router (`geo` skill)
TOP_LINK="${SKILLS_TARGET}/geo"
if [ -L "${TOP_LINK}" ] || [ -e "${TOP_LINK}" ]; then
    echo "  ↻ ${TOP_LINK} already exists — replacing."
    rm -rf "${TOP_LINK}"
fi
ln -s "${REPO_ROOT}/geo" "${TOP_LINK}"
echo "  ✓ ${TOP_LINK} → ${REPO_ROOT}/geo"

# 4. Symlink each sub-skill
echo
echo "→ Linking sub-skills:"
for skill_dir in "${REPO_ROOT}"/skills/*/; do
    skill_name="$(basename "${skill_dir%/}")"
    sub_link="${SKILLS_TARGET}/${skill_name}"
    if [ -L "${sub_link}" ] || [ -e "${sub_link}" ]; then
        rm -rf "${sub_link}"
    fi
    ln -s "${skill_dir%/}" "${sub_link}"
    echo "  ✓ ${skill_name}"
done

# 5. Python deps
echo
echo "→ Installing Python dependencies:"
if command -v python3 >/dev/null 2>&1; then
    python3 -m pip install --user -r "${REPO_ROOT}/requirements.txt" --quiet
    echo "  ✓ requirements.txt installed (--user)"
else
    echo "  ⚠ python3 not found — install Python 3.9+ then re-run:"
    echo "    python3 -m pip install --user -r ${REPO_ROOT}/requirements.txt"
fi

echo
echo "✓ Install complete. Try:"
echo "    /geo audit https://example.com"
