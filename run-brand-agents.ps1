<#
Run Melo brand strategy prompts through native Windows Pi and/or Agy.

Usage from PowerShell:
  cd "C:\CreativeOS\Vanta\Melo-School-Marketing"
  .\run-brand-agents.ps1

Run only one:
  .\run-brand-agents.ps1 -Agent pi
  .\run-brand-agents.ps1 -Agent agy

Custom prompt:
  .\run-brand-agents.ps1 -PromptFile ".\brand-agent-prompt.md"

Notes:
- This should be run from native Windows PowerShell, not WSL.
- Vanta can edit brand-agent-prompt.md, then you run this script.
- Outputs are written as UTF-8 markdown files in this same folder.
#>

param(
  [ValidateSet("both", "pi", "agy")]
  [string]$Agent = "both",

  [string]$ProjectDir = "C:\CreativeOS\01_Projects\Code\Personal_Stuff\2026-03-14_School_Management_System",

  [string]$PromptFile = "C:\CreativeOS\Vanta\Melo-School-Marketing\brand-agent-prompt.md",

  [string]$OutDir = "C:\CreativeOS\Vanta\Melo-School-Marketing",

  [string]$PiOut = "pi-brand-strategy-output.md",
  [string]$AgyOut = "agy-brand-strategy-output.md"
)

$ErrorActionPreference = "Stop"

function Assert-Exists($Path, $Label) {
  if (-not (Test-Path $Path)) {
    throw "$Label not found: $Path"
  }
}

function Write-Utf8File($Path, $Content) {
  $Content | Out-File -FilePath $Path -Encoding utf8
}

Assert-Exists $ProjectDir "Project directory"
Assert-Exists $PromptFile "Prompt file"
Assert-Exists $OutDir "Output directory"

$PromptText = Get-Content -Raw -Path $PromptFile
$RunStamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

Set-Location $ProjectDir
Write-Host "Melo brand agent runner" -ForegroundColor Cyan
Write-Host "Project: $ProjectDir"
Write-Host "Prompt:  $PromptFile"
Write-Host "Output:  $OutDir"
Write-Host "Agent:   $Agent"
Write-Host ""

if ($Agent -eq "both" -or $Agent -eq "pi") {
  Write-Host "Running Pi..." -ForegroundColor Yellow
  $piPath = (Get-Command pi -ErrorAction Stop).Source
  Write-Host "Pi: $piPath"

  $piPrompt = @"
$PromptText

Additional instruction:
You are running in native Windows PowerShell from the project root. Inspect the repo read-only. Do not modify files. Return the requested brand strategy output in clean markdown.
"@

  # Keep this close to the known-good native PowerShell usage:
  #   pi -p "your prompt"
  # Avoid --tools / --no-session here; some Pi/provider combos report no tool access when over-constrained.
  $piResult = & pi -p $piPrompt 2>&1
  $piOutputPath = Join-Path $OutDir $PiOut
  Write-Utf8File $piOutputPath (($piResult | Out-String).Trim())
  Write-Host "Pi output written: $piOutputPath" -ForegroundColor Green
}

if ($Agent -eq "both" -or $Agent -eq "agy") {
  Write-Host "Running Agy..." -ForegroundColor Yellow
  $agyCmd = Get-Command agy -ErrorAction SilentlyContinue
  if (-not $agyCmd) {
    $fallbackAgy = "C:\Users\johno\AppData\Local\agy\bin\agy.exe"
    Assert-Exists $fallbackAgy "Agy executable"
    $agyExe = $fallbackAgy
  } else {
    $agyExe = $agyCmd.Source
  }
  Write-Host "Agy: $agyExe"

  $agyPrompt = @"
$PromptText

Additional instruction:
You are running in native Windows PowerShell from the project root. Inspect the repo read-only. Do not modify files. Return the requested brand strategy output in clean markdown.
"@

  $agyResult = & $agyExe -p $agyPrompt 2>&1
  $agyOutputPath = Join-Path $OutDir $AgyOut
  Write-Utf8File $agyOutputPath (($agyResult | Out-String).Trim())
  Write-Host "Agy output written: $agyOutputPath" -ForegroundColor Green
}

Write-Host ""
Write-Host "Done. Send Vanta the two output files or just say 'read the outputs now'." -ForegroundColor Cyan
