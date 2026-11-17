# GEO Audit Toolkit — installer (Windows / PowerShell)
#
# Symlinks the toolkit's skills + top-level `geo` router into
# %USERPROFILE%\.claude\skills\, so Claude Code picks them up live.
#
# Run from the repo root (PowerShell, as Administrator OR with Developer Mode
# enabled — Windows requires elevation for symlink creation):
#     .\install-win.ps1
#
# If symlinks fail, the script falls back to robocopy (full copy). Re-run
# after every git pull in that case.

$ErrorActionPreference = "Stop"
$RepoRoot      = Split-Path -Parent $MyInvocation.MyCommand.Path
$SkillsTarget  = Join-Path $env:USERPROFILE ".claude\skills"

Write-Host "→ GEO Audit Toolkit installer"
Write-Host "  repo:    $RepoRoot"
Write-Host "  target:  $SkillsTarget"
Write-Host ""

# 1. Sanity check
if (-not (Test-Path (Join-Path $RepoRoot "scripts"))) {
    Write-Host "✗ Missing scripts/ — run from repo root." -ForegroundColor Red
    exit 1
}

# 2. Target dir
New-Item -ItemType Directory -Path $SkillsTarget -Force | Out-Null

function New-SkillLink($Source, $LinkPath) {
    if (Test-Path $LinkPath) { Remove-Item -Recurse -Force $LinkPath }
    try {
        New-Item -ItemType SymbolicLink -Path $LinkPath -Target $Source -ErrorAction Stop | Out-Null
        Write-Host "  ✓ $LinkPath" -ForegroundColor Green
    } catch {
        Write-Host "  ⚠ Symlink failed (need Admin or Dev Mode) — copying instead." -ForegroundColor Yellow
        robocopy $Source $LinkPath /MIR /NFL /NDL /NJH /NJS | Out-Null
        Write-Host "  ✓ $LinkPath (copied)" -ForegroundColor Green
    }
}

# 3. Top-level router
New-SkillLink (Join-Path $RepoRoot "geo") (Join-Path $SkillsTarget "geo")

# 4. Sub-skills
Write-Host ""
Write-Host "→ Linking sub-skills:"
Get-ChildItem (Join-Path $RepoRoot "skills") -Directory | ForEach-Object {
    New-SkillLink $_.FullName (Join-Path $SkillsTarget $_.Name)
}

# 5. Python deps
Write-Host ""
Write-Host "→ Installing Python dependencies:"
$python = (Get-Command python3 -ErrorAction SilentlyContinue) ?? (Get-Command python -ErrorAction SilentlyContinue)
if ($python) {
    & $python.Source -m pip install --user -r (Join-Path $RepoRoot "requirements.txt") --quiet
    Write-Host "  ✓ requirements.txt installed (--user)" -ForegroundColor Green
} else {
    Write-Host "  ⚠ python not found — install Python 3.9+ then run:" -ForegroundColor Yellow
    Write-Host "    python -m pip install --user -r requirements.txt"
}

Write-Host ""
Write-Host "✓ Install complete. Try:" -ForegroundColor Green
Write-Host "    /geo audit https://example.com"
