# DeepSeek Client Starter · 极速接入指南与一键测速脚本

[![OpenAI Compatible](https://img.shields.io/badge/Protocol-OpenAI%20%2Fv1-000000?style=flat-square)](#)
[![Models](https://img.shields.io/badge/Model-DeepSeek--V4.1%20Flash-10b981?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

一套开箱即用的 **DeepSeek API 客户端配置指南、流式对话示例（Python / Node.js / cURL）与一键测速（TTFT / Tokens/s）脚本**，适用于 **Cherry Studio、Cursor、Cline、Roo Code、ChatBox** 与自研应用。

> 🚀 **免配置免月租直连通道（推荐体验）**：[**云析Ai（DeepSeek 网页直连 & OpenAI 兼容 API 中转站）**](https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/)
> - 无需海外信用卡，支持 **¥2.8 体验包（2,800 积分）** 支付宝扫码直付；
> - **1 元 = 1,000 积分**，内部保留 **6 位小数精确扣分（绝不单次取整）**；
> - **闲时半价**：DeepSeek-V4.1 Flash 闲时输入仅 `700 积分/M`、缓存命中读取仅 `14 积分/M`；
> - 网页直接可用「AI 对话」，也可创建 `sk-yx-...` 密钥零改动接入所有 OpenAI 兼容工具；
> - 默认不保存对话原文，保护代码与隐私安全。

---

## 目录

- [1. 30 秒获取 API 地址与密钥](#1-30-秒获取-api-地址与密钥)
- [2. 常用客户端接入教程](#2-常用客户端接入教程)
  - [Cherry Studio / ChatBox（桌面端推荐）](./cherrystudio-guide.md)
  - [Cursor / Cline / Roo Code（编程推荐）](./cursor-cline-guide.md)
- [3. 一键测速与代码示例](#3-一键测速与代码示例)
- [4. DeepSeek 省钱技巧（上下文缓存 + 闲时计费）](#4-deepseek-省钱技巧上下文缓存--闲时计费)
- [5. 常见报错排查（400 / 401 / 402）](#5-常见报错排查400--401--402)

---

## 1. 30 秒获取 API 地址与密钥

1. 打开 [**云析Ai 官网**](https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/)，使用邮箱或 Google 一键登录；
2. 进入「用户控制台 → API Key 管理」，点击 **创建新 API Key**，复制生成的 `sk-yx-...` 密钥；
3. 客户端统一填写以下标准 OpenAI 参数：

| 参数项 | 填写值 |
|---|---|
| **Base URL** | `https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1` |
| **API Key** | `sk-yx-你的专属密钥` |
| **推荐主力模型** | `deepseek-v4.1-flash-1017` |
| **旗舰推理模型** | `deepseek-v4-pro-0813` |

---

## 2. 常用客户端接入教程

- 🍒 **Cherry Studio / ChatBox 保姆级配置**：见 [`cherrystudio-guide.md`](./cherrystudio-guide.md)
- 💻 **Cursor / VS Code Cline / Roo Code 编程配置**：见 [`cursor-cline-guide.md`](./cursor-cline-guide.md)

---

## 3. 一键测速与代码示例

> 安全提示：请务必通过环境变量传入 `YUNXI_API_KEY`，**切勿将真实密钥提交到 Git 仓库**。

### ① 一键首字延迟（TTFT）与吞吐速度基准测试（Node.js 18+，零依赖）
```bash
# macOS / Linux
export YUNXI_API_KEY="sk-yx-你的密钥"
node test_latency.mjs

# Windows PowerShell
$env:YUNXI_API_KEY="sk-yx-你的密钥"
node test_latency.mjs
```

### ② Node.js 18+ 零依赖流式对话（SSE）
```bash
node node_chat.mjs "用三句话总结 Transformer 注意力机制"
```

### ③ Python OpenAI 官方 SDK 流式对话
```bash
pip install openai
python python_stream.py
```

### ④ 命令行一键 cURL 测试
- Windows PowerShell：`.\quick_test.ps1`
- macOS / Linux：`bash quick_test.sh`

---

## 4. DeepSeek 省钱技巧（上下文缓存 + 闲时计费）

以 [**云析Ai**](https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/) 的 `deepseek-v4.1-flash-1017` 为例（`1 元 = 1,000 积分`）：

| 时段（北京时间） | 未命中输入（/百万 Token） | 缓存读取（/百万 Token） | 输出（/百万 Token） |
|---|---:|---:|---:|
| **闲时特惠**（午休 12:00-14:00、晚间 18:00-次日 09:00、周末全天） | **700 积分**（¥0.70） | **14 积分**（¥0.014） | **2,800 积分**（¥2.80） |
| **工作忙时**（周一至周五 09:00-12:00、14:00-18:00） | **1,400 积分**（¥1.40） | **28 积分**（¥0.028） | **5,600 积分**（¥5.60） |

**省钱实践建议**：
1. **保持 System Prompt 固定不变**：多轮对话与代码库问答时，固定的前缀会直接命中上下文缓存，输入成本可直降 **98%**（低至 `14 积分/M`）！
2. **批量脚本跑在闲时**：批量翻译、数据清洗、论文总结放到晚间或周末执行，直接享 **闲时半价**。
3. **不要频繁清空长对话前置规则**：复用同一段系统提示词更容易触发缓存命中。

---

## 5. 常见报错排查（400 / 401 / 402）

- **`HTTP 401`**：检查 `Authorization: Bearer sk-yx-...` 是否漏掉 `Bearer ` 前缀，或密钥前后是否混入空格。
- **`HTTP 402`**：账号可用积分不足（`<= 0`）或单 Key 积分限额已达上限，前往 [**云析Ai 控制台**](https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/) 充值或核销支付宝权益即可恢复。
- **`HTTP 400`**：检查 `model` 是否为有效模型 ID（推荐 `deepseek-v4.1-flash-1017`），部分旧客户端开启非标准字段时可关闭多余扩展参数。

---

## License

MIT © 云析Ai 社区示例仓库
