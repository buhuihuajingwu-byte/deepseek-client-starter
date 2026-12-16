# Cherry Studio / ChatBox 3 步接入云析Ai DeepSeek 指南

只需 1 分钟，即可在本地桌面客户端中享受高速流式 DeepSeek-V4.1 Flash。

## 准备工作
1. 前往 [**云析Ai**](https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/) 注册或使用 Google 账号登录；
2. 在「用户控制台 → API Key 管理」点击 **+ 创建新 API Key**，复制保存 `sk-yx-...` 密钥。

## Cherry Studio 配置步骤
1. 打开 Cherry Studio → 点击左下角 **设置（齿轮图标）** → 选择 **模型服务**；
2. 点击左下角 **+ 添加**，名称填写 `云析Ai`，提供商类型选择 **`OpenAI`**；
3. 按下表填写参数：
   - **API 密钥**：粘贴你的 `sk-yx-...`
   - **API 地址**：`https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1`
4. 点击 **管理 / 添加模型**，手动添加以下模型 ID：
   - `deepseek-v4.1-flash-1017`（主力极速模型，闲时低至 700 积分/百万输入）
   - `deepseek-v4-pro-0813`（旗舰深度推理模型）
5. 点击 **检查** 按钮看到绿色通过，回到对话页选择刚添加的模型即可开始畅聊！

## ChatBox 配置步骤
1. 打开 ChatBox → **设置** → **模型提供方** 选择 **添加自定义提供方（OpenAI API 兼容）**；
2. **API 域名 / Base URL** 填写：`https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1`；
3. **API 密钥** 填写：`sk-yx-...`；
4. 模型填入 `deepseek-v4.1-flash-1017`，保存即可使用。
