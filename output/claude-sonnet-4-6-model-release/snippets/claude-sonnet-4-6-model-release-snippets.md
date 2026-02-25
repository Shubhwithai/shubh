# Claude Sonnet 4.6 + Portkey — Code Snippets

## Overview
Copy-paste code snippets for accessing Claude Sonnet 4.6 through Portkey's AI Gateway in Python, JavaScript, and cURL. Covers basic setup, streaming, extended thinking, fallbacks, and observability.

---

## Python

### Installation
```bash
pip install portkey-ai
```

### Basic Setup — Claude Sonnet 4.6 via Portkey
```python
import os
from portkey_ai import Portkey

# Initialize Portkey to route requests to Anthropic / Claude Sonnet 4.6
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),        # Your Portkey key
    provider="anthropic",                         # Route to Anthropic
    Authorization=os.getenv("ANTHROPIC_API_KEY")  # Your Anthropic key
)

response = client.chat.completions.create(
    model="claude-sonnet-4-5",  # Claude Sonnet 4.6
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello from Portkey!"}]
)

print(response.choices[0].message.content)
# Every request automatically logged at app.portkey.ai ✨
```

### Streaming
```python
# Stream Claude Sonnet 4.6 with full observability intact
stream = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=512,
    messages=[{"role": "user", "content": "Explain LLM gateways."}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
# Portkey logs the full response after stream completes ✨
```

### Extended Thinking
```python
# Claude Sonnet 4.6 extended thinking via Portkey
response = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=16000,          # Must be > budget_tokens
    thinking={
        "type": "enabled",
        "budget_tokens": 10000  # Max internal reasoning tokens
    },
    messages=[{"role": "user", "content": "Design a fault-tolerant AI pipeline."}]
)

for block in response.content:
    if block.type == "thinking":
        print(f"Thinking: {len(block.thinking)} chars of reasoning")
    elif block.type == "text":
        print(f"Answer: {block.text}")
# Thinking token cost tracked separately in Portkey dashboard ✨
```

### Automatic Fallback Chain
```python
import os
from portkey_ai import Portkey

# Claude Sonnet 4.6 → GPT-4o → Gemini Flash (automatic failover)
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

resilient_client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(config=config)

response = resilient_client.chat.completions.create(
    messages=[{"role": "user", "content": "Hello!"}]
)
print(f"Served by: {response.model}")
# Portkey switches providers silently on any 5xx/timeout ✨
```

### Observability — Tag Requests
```python
# Add metadata to every Claude Sonnet 4.6 request
tracked_client = client.with_options(
    metadata={
        "_user": "user_42",             # Track per-user tokens
        "environment": "production",    # Separate prod/staging costs
        "feature": "document-analysis"  # Per-feature cost tracking
    }
)

response = tracked_client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=512,
    messages=[{"role": "user", "content": "Summarize this document..."}]
)
# View cost breakdown at app.portkey.ai → Logs ✨
```

### OpenAI SDK Compatibility
```python
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Use your existing OpenAI SDK — just change 2 lines
client = OpenAI(
    api_key=os.getenv("ANTHROPIC_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,          # ← Line 1: Portkey endpoint
    default_headers=createHeaders(          # ← Line 2: Portkey headers
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"
    )
)

response = client.chat.completions.create(
    model="claude-sonnet-4-5",
    max_tokens=512,
    messages=[{"role": "user", "content": "Hello!"}]
)
# All existing OpenAI SDK code works unchanged ✨
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install portkey-ai
```

### Basic Setup
```javascript
import Portkey from "portkey-ai";

// Initialize Portkey for Claude Sonnet 4.6
const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY,          // Your Portkey key
  provider: "anthropic",                         // Route to Anthropic
  Authorization: process.env.ANTHROPIC_API_KEY   // Your Anthropic key
});

// Make a request through Claude Sonnet 4.6
const response = await client.chat.completions.create({
  model: "claude-sonnet-4-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Hello from Portkey!" }]
});

console.log(response.choices[0].message.content);
// Logged at app.portkey.ai ✨
```

### Fallback Config (TypeScript)
```typescript
import Portkey from "portkey-ai";

const fallbackConfig = {
  strategy: { mode: "fallback" as const },
  targets: [
    {
      provider: "anthropic",
      apiKey: process.env.ANTHROPIC_API_KEY,
      overrideParams: { model: "claude-sonnet-4-5" }
    },
    {
      provider: "openai",
      apiKey: process.env.OPENAI_API_KEY,
      overrideParams: { model: "gpt-4o" }
    }
  ]
};

const resilientClient = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY!
}).withOptions({ config: fallbackConfig });

const response = await resilientClient.chat.completions.create({
  messages: [{ role: "user", content: "What is an AI Gateway?" }]
});

console.log(`Served by: ${response.model}`);
// Auto-switches to GPT-4o if Anthropic is down ✨
```

### Streaming (Node.js)
```javascript
// Stream Claude Sonnet 4.6 responses
const stream = await client.chat.completions.create({
  model: "claude-sonnet-4-5",
  max_tokens: 512,
  messages: [{ role: "user", content: "Explain AI Gateways." }],
  stream: true
});

for await (const chunk of stream) {
  if (chunk.choices[0]?.delta?.content) {
    process.stdout.write(chunk.choices[0].delta.content);
  }
}
// Full response logged after stream ends ✨
```

---

## cURL (REST API)

### Basic Request
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 1024,
    "messages": [
      {"role": "user", "content": "Hello from cURL via Portkey!"}
    ]
  }'
```

### With Metadata for Observability
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -H "x-portkey-metadata: {\"_user\": \"user_42\", \"environment\": \"production\"}" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 512,
    "messages": [
      {"role": "user", "content": "What is semantic caching?"}
    ]
  }'
```

### Streaming via cURL
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: anthropic" \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -d '{
    "model": "claude-sonnet-4-5",
    "max_tokens": 512,
    "stream": true,
    "messages": [
      {"role": "user", "content": "Explain AI gateways briefly."}
    ]
  }'
```

---

## Notes

- **Model ID**: Claude Sonnet 4.6 uses the identifier `claude-sonnet-4-5` in API calls
- **Anthropic key placement**: Pass your Anthropic key as `Authorization` (Python) or `Authorization` header — not as `api_key` (that's your Portkey key)
- **Extended thinking**: Requires `max_tokens > budget_tokens`. Set `max_tokens` to at least `budget_tokens + 2000`
- **Dashboard**: All requests viewable in real-time at [app.portkey.ai](https://app.portkey.ai)
- **Gateway**: Open-source at [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
- **Docs**: [portkey.ai/docs](https://portkey.ai/docs/)
