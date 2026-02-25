# Portkey AI Integration Guide: Claude Sonnet 4.6

A complete reference guide for integrating Claude Sonnet 4.6 with Portkey's AI Gateway — covering Python, JavaScript, and REST API patterns.

---

## Quick Start

Get Claude Sonnet 4.6 running through Portkey in under 2 minutes:

```bash
pip install portkey-ai
```

```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="anthropic",
    Authorization=os.getenv("ANTHROPIC_API_KEY")
)

response = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=512,
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
```

---

## Installation

### Python
```bash
pip install portkey-ai
# Minimum: Python 3.9+, portkey-ai>=1.0.0
```

### JavaScript / TypeScript
```bash
npm install portkey-ai
# Minimum: Node.js 18+
```

### Environment Variables
```bash
export PORTKEY_API_KEY="pk-..."          # Your Portkey key (get free at app.portkey.ai)
export ANTHROPIC_API_KEY="sk-ant-..."   # Claude Sonnet 4.6 access
export OPENAI_API_KEY="sk-..."          # Optional: for fallback to GPT-4o
export GOOGLE_API_KEY="AIza..."         # Optional: for fallback to Gemini
```

---

## Authentication

Portkey uses two-level authentication:
1. **Portkey API key** — routes and tracks requests (goes in `api_key`)
2. **Provider API key** — authenticates with Anthropic (goes in `Authorization`)

```python
from portkey_ai import Portkey

# Python
client = Portkey(
    api_key="pk-your-portkey-key",       # Portkey key
    provider="anthropic",
    Authorization="sk-ant-your-key"      # Anthropic key
)
```

```javascript
// JavaScript
import Portkey from "portkey-ai";

const client = new Portkey({
  apiKey: "pk-your-portkey-key",        // Portkey key
  provider: "anthropic",
  Authorization: "sk-ant-your-key"      // Anthropic key
});
```

```bash
# cURL
curl https://api.portkey.ai/v1/chat/completions \
  -H "x-portkey-api-key: pk-your-portkey-key" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer sk-ant-your-key" \
  ...
```

---

## Core Operations

### Chat Completion

**Python**
```python
response = client.chat.completions.create(
    model="claude-sonnet-4-5",    # Claude Sonnet 4.6
    max_tokens=1024,
    system="You are a helpful assistant.",
    messages=[
        {"role": "user", "content": "What is an AI Gateway?"}
    ]
)
print(response.choices[0].message.content)
print(f"Tokens: {response.usage.total_tokens}")
```

**JavaScript**
```javascript
const response = await client.chat.completions.create({
  model: "claude-sonnet-4-5",
  max_tokens: 1024,
  messages: [
    { role: "user", content: "What is an AI Gateway?" }
  ]
});
console.log(response.choices[0].message.content);
```

**cURL**
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "What is an AI Gateway?"}]
  }'
```

---

### Streaming

**Python**
```python
stream = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=512,
    messages=[{"role": "user", "content": "Explain LLM caching."}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

**JavaScript (Node.js)**
```javascript
const stream = await client.chat.completions.create({
  model: "claude-sonnet-4-5",
  max_tokens: 512,
  messages: [{ role: "user", content: "Explain LLM caching." }],
  stream: true
});

for await (const chunk of stream) {
  if (chunk.choices[0]?.delta?.content) {
    process.stdout.write(chunk.choices[0].delta.content);
  }
}
```

---

### Extended Thinking

Claude Sonnet 4.6 supports extended thinking for complex reasoning:

```python
response = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=16000,       # Must be > budget_tokens
    thinking={
        "type": "enabled",
        "budget_tokens": 10000
    },
    messages=[
        {"role": "user", "content": "Design a fault-tolerant multi-provider AI system."}
    ]
)

for block in response.content:
    if block.type == "thinking":
        print(f"Thinking: {len(block.thinking)} chars")
    elif block.type == "text":
        print(f"Answer: {block.text}")
```

> **Note:** `max_tokens` must be greater than `budget_tokens`. Recommended: `max_tokens = budget_tokens + 3000` minimum.

---

## Advanced Features

### Automatic Fallbacks

```python
# Claude Sonnet 4.6 → GPT-4o → Gemini Flash on failure
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "override_params": {"model": "claude-sonnet-4-5"}},
        {"provider": "openai",
         "api_key": os.getenv("OPENAI_API_KEY"),
         "override_params": {"model": "gpt-4o"}},
        {"provider": "google",
         "api_key": os.getenv("GOOGLE_API_KEY"),
         "override_params": {"model": "gemini-2.0-flash"}}
    ]
}

resilient_client = Portkey(api_key=os.getenv("PORTKEY_API_KEY")).with_options(config=config)
```

### Load Balancing

```python
# Distribute Claude Sonnet 4.6 traffic across two Anthropic keys
config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "weight": 0.7,
         "override_params": {"model": "claude-sonnet-4-5"}},
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY_2"),
         "weight": 0.3,
         "override_params": {"model": "claude-sonnet-4-5"}}
    ]
}
```

### Retry Logic

```python
# Retry failed Claude Sonnet 4.6 requests with exponential backoff
config = {
    "retry": {
        "attempts": 5,
        "on_status_codes": [429, 500, 502, 503, 504]
    }
}

client_with_retry = client.with_options(config=config)
```

### Semantic Caching

```python
# Cache similar Claude Sonnet 4.6 responses — save 30-40% on API costs
config = {
    "cache": {
        "mode": "semantic",       # Match similar queries, not just identical
        "max_age": 86400          # Cache for 24 hours (seconds)
    }
}

cached_client = client.with_options(config=config)
```

### Guardrails

```python
# Validate Claude Sonnet 4.6 outputs before they reach users
config = {
    "output_guardrails": [
        {
            "default.contains": {
                "operator": "none",
                "words": ["confidential", "internal only"]
            },
            "deny": True
        }
    ]
}

safe_client = client.with_options(config=config)
```

### Observability Metadata

```python
# Tag requests for per-user, per-feature cost tracking
tracked_client = client.with_options(
    metadata={
        "_user": "user_42",
        "environment": "production",
        "feature": "document-analysis",
        "session_id": "sess_abc123"
    }
)
# View at: https://app.portkey.ai → Logs
```

---

## Framework Integration

### OpenAI SDK Compatibility

Use your existing OpenAI Python SDK with Claude Sonnet 4.6 via Portkey — just change 2 lines:

```python
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

client = OpenAI(
    api_key=os.getenv("ANTHROPIC_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,           # ← Change 1
    default_headers=createHeaders(           # ← Change 2
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"
    )
)

# All existing OpenAI SDK code works unchanged
response = client.chat.completions.create(
    model="claude-sonnet-4-5",
    messages=[{"role": "user", "content": "Hello!"}]
)
```

### LangChain

```python
from langchain_openai import ChatOpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

llm = ChatOpenAI(
    model="claude-sonnet-4-5",
    openai_api_key=os.getenv("ANTHROPIC_API_KEY"),
    openai_api_base=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"
    )
)
```

### FastAPI

```python
from fastapi import FastAPI
from portkey_ai import Portkey
import os

app = FastAPI()
portkey_client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="anthropic",
    Authorization=os.getenv("ANTHROPIC_API_KEY")
)

@app.post("/chat")
async def chat(message: str, user_id: str):
    tracked = portkey_client.with_options(
        metadata={"_user": user_id}
    )
    response = tracked.chat.completions.create(
        model="claude-sonnet-4-5",
        max_tokens=512,
        messages=[{"role": "user", "content": message}]
    )
    return {"response": response.choices[0].message.content}
```

---

## Error Handling

```python
from portkey_ai import Portkey
import logging

logger = logging.getLogger(__name__)

def safe_claude_call(prompt: str, client: Portkey) -> str:
    try:
        response = client.chat.completions.create(
            model="claude-sonnet-4-5",
            max_tokens=512,
            messages=[{"role": "user", "content": prompt}]
        )
        return response.choices[0].message.content

    except Exception as e:
        error_str = str(e)

        if "401" in error_str or "authentication" in error_str.lower():
            logger.error("Auth error — check ANTHROPIC_API_KEY is set correctly")
        elif "429" in error_str:
            logger.warning("Rate limit hit — configure retries or load balancing")
        elif "500" in error_str or "503" in error_str:
            logger.error("Anthropic server error — fallback should activate")
        elif "timeout" in error_str.lower():
            logger.error("Request timeout — consider adding request_timeout to config")
        else:
            logger.error(f"Unexpected error: {e}")

        raise
```

---

## Reference

| Resource | Link |
|----------|------|
| Portkey Quick Start | [portkey.ai/docs/introduction/make-your-first-request](https://portkey.ai/docs/introduction/make-your-first-request) |
| AI Gateway Docs | [portkey.ai/docs/product/ai-gateway](https://portkey.ai/docs/product/ai-gateway) |
| Fallbacks | [portkey.wiki/gh-12](https://portkey.wiki/gh-12) |
| Retries | [portkey.wiki/gh-11](https://portkey.wiki/gh-11) |
| Load Balancing | [portkey.wiki/gh-13](https://portkey.wiki/gh-13) |
| Guardrails | [portkey.ai/docs/product/guardrails](https://portkey.ai/docs/product/guardrails) |
| Semantic Caching | [portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic](https://portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic) |
| Observability | [portkey.ai/docs/product/observability](https://portkey.ai/docs/product/observability) |
| MCP Gateway | [portkey.ai/docs/product/mcp-gateway](https://portkey.ai/docs/product/mcp-gateway) |
| GitHub (open-source) | [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) |
| Dashboard | [app.portkey.ai](https://app.portkey.ai) |
| Discord | [discord.gg/DD7vgKK299](https://discord.gg/DD7vgKK299) |

---

*⭐ Star the open-source AI Gateway: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)*
