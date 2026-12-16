"""
云析Ai · Python OpenAI 官方 SDK 流式调用示例
使用前请安装依赖: pip install openai
运行方式:
  Windows PowerShell:
    $env:YUNXI_API_KEY="sk-yx-你的密钥"
    python examples/python_stream.py
  macOS / Linux:
    export YUNXI_API_KEY="sk-yx-你的密钥"
    python examples/python_stream.py
"""

import os
import sys
from openai import OpenAI

API_KEY = os.environ.get("YUNXI_API_KEY", "").strip()
BASE_URL = os.environ.get(
    "YUNXI_BASE_URL",
    "https://yunxi-deepseek-gateway.yunxi-cf-gateway.workers.dev/v1",
)
MODEL = os.environ.get("YUNXI_MODEL", "deepseek-v4.1-flash-1017")


def main() -> None:
    if not API_KEY:
        print("请先设置环境变量 YUNXI_API_KEY（可在云析Ai控制台创建 sk-yx-... 密钥）")
        sys.exit(1)

    prompt = " ".join(sys.argv[1:]).strip() or "用通俗易懂的一段话解释量子纠缠。"
    client = OpenAI(base_url=BASE_URL, api_key=API_KEY)

    print(f"模型: {MODEL}\n提问: {prompt}\n---")
    stream = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        stream=True,
    )

    for chunk in stream:
        if not chunk.choices:
            continue
        delta = chunk.choices[0].delta
        content = getattr(delta, "content", None)
        if content:
            print(content, end="", flush=True)
    print("\n---")


if __name__ == "__main__":
    main()
