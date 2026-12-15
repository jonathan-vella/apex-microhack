<#
.SYNOPSIS
    Imports the pinned CoE Golden Archetype (university) from jonathan-vella/apex-factory-coe
    into a consumer repository without mutating packaged APEX review hashes.
.DESCRIPTION
    Clones jonathan-vella/apex-factory-coe at a pinned commit SHA, copies
    agent-output/university/ and infra/bicep/university/ into TargetRepo, verifies
    SHA-256 parity on copied files, refuses accidental overwrites unless -Force is set,
    and ensures agent-output/**/tmp/ is present in the consumer repository's .gitignore.
.PARAMETER TargetRepo
    Path to the consumer repository root (defaults to current working directory).
.PARAMETER RepoUrl
    Git URL of the CoE master repository.
.PARAMETER CommitSha
    Pinned commit SHA to import for reproducible workshop runs.
.PARAMETER Force
    Overwrite existing agent-output/university or infra/bicep/university directories.
#>
[CmdletBinding()]
param(
    [string]$TargetRepo = (Get-Location).Path,
    [string]$RepoUrl = 'https://github.com/jonathan-vella/apex-factory-coe.git',
    [string]$CommitSha = 'c603ba22ad674485b7279a1d369386d1f056ea38',
    [switch]$Force
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$resolvedTarget = (Resolve-Path -Path $TargetRepo).Path
$destAgentOutput = Join-Path (Join-Path $resolvedTarget 'agent-output') 'university'
$destInfra = Join-Path (Join-Path (Join-Path $resolvedTarget 'infra') 'bicep') 'university'

if (-not $Force) {
    foreach ($existing in @($destAgentOutput, $destInfra)) {
        if (Test-Path -Path $existing) {
            throw "Refusing to overwrite existing path '$existing'. Re-run with -Force to replace it."
        }
    }
}

$tempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("apex-coe-import-" + [System.Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tempRoot | Out-Null

try {
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        & git init --quiet $tempRoot 2>$null
        if ($LASTEXITCODE -ne 0) { throw "git init failed." }

        & git -C $tempRoot remote add origin $RepoUrl 2>$null
        & git -C $tempRoot fetch --quiet --depth 1 origin $CommitSha 2>$null
        if ($LASTEXITCODE -ne 0) {
            & git -C $tempRoot fetch --quiet origin 2>$null
        }
        & git -C $tempRoot -c core.autocrlf=false checkout --quiet $CommitSha 2>$null
        if ($LASTEXITCODE -ne 0) {
            throw "Failed to checkout pinned CoE commit '$CommitSha' from '$RepoUrl'."
        }
    } finally {
        $ErrorActionPreference = $prevEap
    }

    $srcAgentOutput = Join-Path (Join-Path $tempRoot 'agent-output') 'university'
    $srcInfra = Join-Path (Join-Path (Join-Path $tempRoot 'infra') 'bicep') 'university'

    if (-not (Test-Path -Path $srcAgentOutput) -or -not (Test-Path -Path $srcInfra)) {
        throw "Expected agent-output/university and infra/bicep/university in '$RepoUrl' at '$CommitSha'."
    }

    foreach ($pair in @(
            @{ Src = $srcAgentOutput; Dst = $destAgentOutput },
            @{ Src = $srcInfra; Dst = $destInfra }
        )) {
        if (Test-Path -Path $pair.Dst) {
            Remove-Item -Path $pair.Dst -Recurse -Force
        }
        $parent = Split-Path -Path $pair.Dst -Parent
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
        Copy-Item -Path $pair.Src -Destination $pair.Dst -Recurse -Force

        # Verify byte-for-byte SHA-256 preservation on every copied file (.NET works on both PS 5.1 and pwsh 7+)
        $sha = [System.Security.Cryptography.SHA256]::Create()
        try {
            $srcFiles = Get-ChildItem -Path $pair.Src -File -Recurse
            foreach ($sf in $srcFiles) {
                $rel = $sf.FullName.Substring($pair.Src.Length).TrimStart('\', '/')
                $df = Join-Path $pair.Dst $rel
                if (-not (Test-Path -Path $df)) {
                    throw "Missing copied file: $df"
                }
                $hSrc = [System.BitConverter]::ToString($sha.ComputeHash([System.IO.File]::ReadAllBytes($sf.FullName)))
                $hDst = [System.BitConverter]::ToString($sha.ComputeHash([System.IO.File]::ReadAllBytes($df)))
                if ($hSrc -ne $hDst) {
                    throw "SHA-256 mismatch for '$rel': expected $hSrc, got $hDst"
                }
            }
        } finally {
            $sha.Dispose()
        }
    }

    # Ensure consumer .gitignore keeps live governance delta scratch private (BOM-free UTF-8)
    $gitignorePath = Join-Path $resolvedTarget '.gitignore'
    $ignoreRule = 'agent-output/**/tmp/'
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    if (Test-Path -Path $gitignorePath) {
        $existingText = [System.IO.File]::ReadAllText($gitignorePath)
        $lines = $existingText -split "\r?\n"
        if ($lines -notcontains $ignoreRule) {
            $sep = if ($existingText.Length -gt 0 -and -not $existingText.EndsWith("`n")) { "`n" } else { "" }
            [System.IO.File]::WriteAllText($gitignorePath, "$existingText$sep$ignoreRule`n", $utf8NoBom)
        }
    } else {
        [System.IO.File]::WriteAllText($gitignorePath, "$ignoreRule`n", $utf8NoBom)
    }

    Write-Output "Imported pinned CoE archetype ($CommitSha) into $resolvedTarget"
    Write-Output "  - agent-output/university (immutable CoE provenance)"
    Write-Output "  - infra/bicep/university (immutable CoE reference)"
    Write-Output "  - .gitignore updated with $ignoreRule"
} finally {
    if (Test-Path -Path $tempRoot) {
        Remove-Item -Path $tempRoot -Recurse -Force
    }
}
