#!/usr/bin/env bash
# GEO Audit Toolkit — uninstaller
#
# Removes the symlinks that install.sh created in ~/.claude/skills/.
# Does NOT remove the repository itself, your audits in site-client/, or
# Python packages — those stay so you can resume later if you want.

set -euo pipefail

SKILLS_TARGET="${HOME}/.claude/skills"

# Skill names this toolkit installs (must match install.sh)
SKILLS=(
    geo
    geo-audit
    geo-schema
    geo-content-health
    geo-crawlers
    geo-rrf
    geo-client
)

echo "→ GEO Audit Toolkit uninstaller"
echo "  removing skill links from ${SKILLS_TARGET}"
echo

removed=0
skipped=0
for skill in "${SKILLS[@]}"; do
    link="${SKILLS_TARGET}/${skill}"
    if [ -L "${link}" ]; then
        rm "${link}"
        echo "  ✓ removed ${skill}"
        removed=$((removed + 1))
    elif [ -e "${link}" ]; then
        echo "  ⚠ ${skill} exists but is not a symlink — leaving it (manual review)"
        skipped=$((skipped + 1))
    fi
done

echo
echo "✓ Done — ${removed} skill link(s) removed, ${skipped} skipped."
echo "  The repo + audits + Python deps were not touched."
