# GPT-5.3-Codex + Portkey — Code Snippets

## Overview
Code snippets for running GPT-5.3-Codex through Portkey's AI Gateway. Covers OpenAI SDK compatibility, semantic caching, fallbacks, and per-developer cost tracking.

---

## Python — OpenAI SDK (drop-in, zero SDK changes)

### Installation
```bash
pip install openai portkey-ai
```

### Basic Setup
```python
import os
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Works with your existing openai.OpenAI code — just add base_url + headers
client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai"
    )
)

response = client.chat.completions.create(
    model="gpt-5.3-codex",
    max_tokens=2048,
    messages=[{
        "role": "user",
        "content": "Write a FastAPI endpoint for CRUD operations on a User model"
    }]
)
print(response.choices[0].message.content)
# Every call logged at app.portkey.ai ✨
```

### Per-Developer Cost Tracking
```python
client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai",
        metadata={
            "_user": "dev_42",              # Per-developer token tracking
            "feature": "code-review",       # Filter by feature in dashboard
            "pr_number": "PR-1234",         # Tag by pull request
            "environment": "production"
        }
    )
)
# View cost per developer, per PR, per feature at app.portkey.ai ✨
```

### Semantic Caching — Repeated Codegen Prompts
```python
from portkey_ai import Portkey

# GPT-5.3-Codex is expensive on long prompts — caching saves 30-40%
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY"),
    config={
        "cache": {
            "mode": "semantic",   # Match similar coding queries
            "max_age": 3600       # Cache for 1 hour
        }
    }
)

response = client.chat.completions.create(
    model="gpt-5.3-codex",
    max_tokens=2048,
    messages=[{"role": "user",
               "content": "Generate a FastAPI CRUD endpoint for User model"}]
)
# First call: ~900ms | Repeated/similar calls: <10ms, $0 tokens ✨
```

### Fallback: Codex → Claude → Gemini
```python
import os, json
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai",
         "api_key": os.getenv("OPENAI_API_KEY"),
         "override_params": {"model": "gpt-5.3-codex"}},
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "override_params": {"model": "claude-sonnet-4-5"}},
        {"provider": "google",
         "api_key": os.getenv("GOOGLE_API_KEY"),
         "override_params": {"model": "gemini-3.0-flash-ultra"}}
    ]
}

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        config=json.dumps(fallback_config)
    )
)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Debug this Python function..."}]
)
print(f"Served by: {response.model}")
# OpenAI down? Build pipeline auto-continues on Claude ✨
```

### Streaming
```python
stream = client.chat.completions.create(
    model="gpt-5.3-codex",
    max_tokens=4096,
    stream=True,
    messages=[{
        "role": "user",
        "content": "Refactor this function to be async and add error handling:\n\ndef process_data(data):\n    result = transform(data)\n    return result"
    }]
)
for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install openai portkey-ai
```

### Basic Setup
```javascript
import OpenAI from "openai";
import { PORTKEY_GATEWAY_URL, createHeaders } from "portkey-ai";

// Drop-in for openai.OpenAI
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: PORTKEY_GATEWAY_URL,
  defaultHeaders: createHeaders({
    apiKey: process.env.PORTKEY_API_KEY,
    provider: "openai",
    metadata: { feature: "codegen", _user: "dev_42" }
  })
});

const response = await client.chat.completions.create({
  model: "gpt-5.3-codex",
  max_tokens: 2048,
  messages: [{
    role: "user",
    content: "Write a TypeScript interface and Zod schema for a User object"
  }]
});

console.log(response.choices[0].message.content);
// Logged at app.portkey.ai ✨
```

---

## cURL

### Basic Request
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{
    "model": "gpt-5.3-codex",
    "max_tokens": 2048,
    "messages": [{
      "role": "user",
      "content": "Write a Python function to parse and validate a JSON config file"
    }]
  }'
```

### With Semantic Caching
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "x-portkey-cache-mode: semantic" \
  -d '{
    "model": "gpt-5.3-codex",
    "max_tokens": 2048,
    "messages": [{"role": "user", "content": "Generate a FastAPI CRUD endpoint"}]
  }'
```

---

## Notes

- **Model ID:** `gpt-5.3-codex` in API calls
- **Max tokens:** GPT-5.3-Codex supports up to 32K output tokens for long file generation
- **Cost tip:** Use `max_tokens` limits — Codex completions can be verbose without them
- **Caching:** Works best for repeated prompt patterns (CRUD templates, boilerplate, debugging)
- **Dashboard:** All calls logged at [app.portkey.ai](https://app.portkey.ai)
- **Docs:** [portkey.ai/docs](https://portkey.ai/docs/)
- **GitHub:** [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
