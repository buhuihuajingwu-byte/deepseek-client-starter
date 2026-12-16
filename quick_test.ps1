# 云析Ai Windows PowerShell 一键测试脚本
# 运行前请先设置：$env:YUNXI_API_KEY="sk-yx-你的密钥"

if (-not $env:YUNXI_API_KEY) {
  Write-Host "❌ 请先执行: `$env:YUNXI_API_KEY='sk-yx-你的密钥'" -ForegroundColor Red
  exit 1
}

$baseUrl = if ($env:YUNXI_BASE_URL) { $env:YUNXI_BASE_URL.TrimEnd('/') } else { 'https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1' }
$body = @{
  model = 'deepseek-v4.1-flash-1017'
  messages = @(@{ role = 'user'; content = 'Explain quantum entanglement in one paragraph.' })
  temperature = 0.7
} | ConvertTo-Json -Depth 5

$resp = Invoke-RestMethod -Method Post -Uri "$baseUrl/chat/completions" `
  -Headers @{ Authorization = "Bearer $($env:YUNXI_API_KEY)" } `
  -ContentType 'application/json; charset=utf-8' `
  -Body ([System.Text.Encoding]::UTF8.GetBytes($body))

Write-Host "`n✅ 模型回复：" -ForegroundColor Green
Write-Host $resp.choices[0].message.content
