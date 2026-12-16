/**
 * 云析Ai · Node.js 18+ 零依赖流式对话示例（原生 fetch + SSE 解析）
 * 运行方式：
 *   $env:YUNXI_API_KEY="sk-yx-你的密钥"
 *   node examples/node_chat.mjs "帮我写一个快速排序算法"
 */

const apiKey = (process.env.YUNXI_API_KEY || '').trim();
const baseUrl = (
  process.env.YUNXI_BASE_URL ||
  'https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1'
).replace(/\/+$/, '');
const model = process.env.YUNXI_MODEL || 'deepseek-v4.1-flash-1017';
const prompt = process.argv.slice(2).join(' ').trim() || '请用三句话介绍 DeepSeek API 的优势。';

if (!apiKey) {
  console.error('❌ 请先设置环境变量 YUNXI_API_KEY（前往云析Ai控制台获取 sk-yx-... 密钥）');
  process.exit(1);
}

const resp = await fetch(`${baseUrl}/chat/completions`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    stream: true,
  }),
});

if (!resp.ok) {
  console.error(`❌ 请求失败 HTTP ${resp.status}:`, await resp.text());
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
      const token = json?.choices?.[0]?.delta?.content;
      if (token) process.stdout.write(token);
      if (json?.usage) {
        process.stdout.write(
          `\n\n[用量统计] 输入=${json.usage.prompt_tokens} (缓存命中=${json.usage.prompt_tokens_details?.cached_tokens ?? 0}), 输出=${json.usage.completion_tokens}\n`
        );
      }
    } catch {
      // 忽略心跳或非 JSON 行
    }
  }
}
process.stdout.write('\n');
