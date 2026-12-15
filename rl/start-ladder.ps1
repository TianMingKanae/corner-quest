# Launch exactly one below-normal-priority local trainer. Run from any directory.
param([ValidateRange(1,8)][int]$Workers=3,[switch]$Resume)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$node=(Get-Command node -CommandType Application | Select-Object -First 1).Source
$trainer=Join-Path $PSScriptRoot 'ladder.cjs'
$folder=Join-Path $root 'out/ladder'
if($env:CQ_TRAIN_DIR){$folder=[System.IO.Path]::GetFullPath($env:CQ_TRAIN_DIR)}
$env:CQ_TRAIN_DIR=$folder
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$state=& $node $trainer status | ConvertFrom-Json
if($state.active){ $state; return }
$stopped=Join-Path $folder 'stop.json'
if((Test-Path -LiteralPath $stopped) -and ((Get-Content -LiteralPath $stopped -Raw).Trim() -eq 'true') -and !$Resume){
  Write-Output 'Trainer was stopped manually. Use -Resume to restart.'
  return
}
$env:CQ_WORKERS="$Workers"
$proc=Start-Process -FilePath $node -WorkingDirectory $root -ArgumentList 'rl/ladder.cjs','loop' -RedirectStandardOutput (Join-Path $folder 'progress.log') -RedirectStandardError (Join-Path $folder 'error.log') -WindowStyle Hidden -PassThru
for($i=0;$i -lt 20;$i++){
  Start-Sleep -Milliseconds 500
  $state=& $node $trainer status | ConvertFrom-Json
  if($state.active){$state;return}
  if($proc.HasExited){break}
}
Get-Content (Join-Path $folder 'error.log') -Tail 10
throw 'Trainer did not start'
