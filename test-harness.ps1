Get-Command agy | Format-List *
Write-Output '---AGY OUTPUT---'
agy -p 'reply with my name is james' | ForEach-Object { 'LINE:' + $_ }
Write-Output '---PI OUTPUT---'
pi -p 'reply with my name is james' | ForEach-Object { 'LINE:' + $_ }
