# Cursor / VS Code Cline / Roo Code 接入云析Ai 指南

适合开发者、计算机专业学生与独立开发者的低成本 AI 编程配置方案。

## 1. VS Code Cline / Roo Code 配置（推荐，支持完整上下文缓存优惠）
1. 在 VS Code 扩展商店安装 **Cline** 或 **Roo Code**；
2. 打开插件设置（右上角齿轮）：
   - **API Provider**：选择 `OpenAI Compatible`
   - **Base URL**：`https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1`
   - **API Key**：填入你的 `sk-yx-...` 密钥
   - **Model ID**：`deepseek-v4.1-flash-1017`
3. 保存后即可直接让 AI 读项目、改代码、跑终端命令。由于 Cline 每轮都会复用大段系统提示与代码上下文，在云析Ai 上会高频触发**缓存命中（闲时仅 14 积分/百万 Token）**，成本极低！

## 2. Cursor 自定义模型配置
1. 打开 Cursor → `Settings` → `Models`；
2. 在 **OpenAI API Key** 栏填入你的 `sk-yx-...`；
3. 打开 **Override OpenAI Base URL** 开关，填入：
   ```
   https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1
   ```
4. 点击 **+ Add Model** 添加 `deepseek-v4.1-flash-1017` 并勾选启用即可。
