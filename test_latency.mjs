/**
 * 云析Ai · DeepSeek API 首字延迟（TTFT）与流式吞吐测速工具（Node.js 18+ 零依赖）
 * 运行方式：
 *   $env:YUNXI_API_KEY="sk-yx-你的密钥"
 *   node examples/test_latency.mjs
 */

const apiKey = (process.env.YUNXI_API_KEY || '').trim();
const baseUrl = (
  process.env.YUNXI_BASE_URL ||
  'https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1'
).replace(/\/+$/, '');
const model = process.env.YUNXI_MODEL || 'deepseek-v4.1-flash-1017';

if (!apiKey) {
  console.error('❌ 请先设置环境变量 YUNXI_API_KEY，例如：$env:YUNXI_API_KEY="sk-yx-..."');
  process.exit(1);
}

console.log(`🚀 开始测速 -> ${baseUrl} | 模型: ${model}`);
const startedAt = performance.now();
let firstTokenAt = 0;
let outputChars = 0;
let usage = null;

const resp = await fetch(`${baseUrl}/chat/completions`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model,
    messages: [{ role: 'user', content: '请列出学习编程的 5 条高效建议，每条不超过 25 字。' }],
    temperature: 0.7,
    stream: true,
  }),
});

if (!resp.ok) {
  console.error(`❌ 测速失败 HTTP ${resp.status}:`, await resp.text());
  process.exit(1);
}

const reader = resp.body.getReader();
const decoder = new TextDecoder();
let buf = '';

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  buf += decoder.decode(value, { stream: true });
  const lines = buf.split('\n');
  buf = lines.pop() || '';
  for (const raw of lines) {
    const line = raw.trim();
    if (!line.startsWith('data:')) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === '[DONE]') continue;
    try {
      const json = JSON.parse(payload);
      const token = json?.choices?.[0]?.delta?.content || json?.choices?.[0]?.delta?.reasoning_content || '';
      if (token) {
        if (!firstTokenAt) firstTokenAt = performance.now();
        outputChars += token.length;
      }
      if (json?.usage) usage = json.usage;
    } catch {}
  }
}

const totalMs = performance.now() - startedAt;
const ttftMs = firstTokenAt ? firstTokenAt - startedAt : totalMs;
const genSec = Math.max(0.001, (totalMs - ttftMs) / 1000);
const outTokens = usage?.completion_tokens || Math.max(1, Math.round(outputChars * 0.65));

console.log('\n📊 测速结果：');
console.log(`- 首字延迟 (TTFT)：${ttftMs.toFixed(0)} ms`);
console.log(`- 总耗时：${totalMs.toFixed(0)} ms`);
console.log(`- 输出字数：${outputChars} 字（估算/实测输出 ${outTokens} Tokens）`);
console.log(`- 生成速度：约 ${(outTokens / genSec).toFixed(1)} tokens/s`);
if (usage) {
  console.log(
    `- 实测 Usage：输入 ${usage.prompt_tokens}（缓存命中 ${usage.prompt_tokens_details?.cached_tokens ?? 0}） / 输出 ${usage.completion_tokens}`
  );
}
