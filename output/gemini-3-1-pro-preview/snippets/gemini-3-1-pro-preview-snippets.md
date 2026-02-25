# Gemini 3.1 Pro Preview + Portkey — Code Snippets

## Overview
Code snippets for running Google's Gemini 3.1 Pro Preview model through Portkey's AI Gateway. Covers basic setup, fallbacks (crucial for preview models), observability, and multimodality.

---

## Python

### Installation
```bash
pip install portkey-ai
```

### Basic Setup
```python
import os
from portkey_ai import Portkey

# Connect to Gemini 3.1 Pro Preview through Portkey
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="google",
    Authorization=os.getenv("GOOGLE_API_KEY")
)

response = client.chat.completions.create(
    model="gemini-3.1-pro-preview",
    max_tokens=4096,
    messages=[{
        "role": "system",
        "content": "You are a senior data scientist."
    }, {
        "role": "user",
        "content": "Analyze the correlation between these variables..."
    }]
)

print(response.choices[0].message.content)
# Every request is fully logged at app.portkey.ai ✨
```

### Fallback: Gemini Preview → Claude Sonnet 4.6
*Preview models can experience downtime or rate limits. A fallback ensures your app stays online.*

```python
import os
from portkey_ai import Portkey

fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "google",
            "api_key": os.getenv("GOOGLE_API_KEY"),
            "override_params": {"model": "gemini-3.1-pro-preview"}
        },
        {
            "provider": "anthropic",
            "api_key": os.getenv("ANTHROPIC_API_KEY"),
            "override_params": {"model": "claude-sonnet-4-5"}
        }
    ]
}

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(config=fallback_config)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain quantum computing."}]
)
print(f"Served by: {response.model}")
# If Google's preview API fails, Portkey auto-routes to Claude in <50ms ✨
```

### Observability: Tagging for Cost Tracking
```python
# Track token usage (including reasoning tokens) per user or feature
tracked_client = client.with_options(
    metadata={
        "_user": "user_research",
        "feature": "data_analysis",
        "environment": "staging",
        "model_cohort": "gemini-3.1-preview"
    }
)

# View cost and latency breakdowns in the Portkey Dashboard Analytics ✨
```

### Multimodal Input (Vision)
```python
response = client.chat.completions.create(
    model="gemini-3.1-pro-preview",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "What is in this architecture diagram?"},
                {
                    "type": "image_url",
                    "image_url": {"url": "https://example.com/arch-diagram.png"}
                }
            ]
        }
    ]
)
# The image and response are both captured in Portkey's logs ✨
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install portkey-ai
```

### Basic Setup with Fallbacks
```javascript
import { Portkey } from "portkey-ai";

const portkey = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY
});

// Configure fallback strategy
const config = {
  strategy: { mode: "fallback" },
  targets: [
    {
      provider: "google",
      api_key: process.env.GOOGLE_API_KEY,
      override_params: { model: "gemini-3.1-pro-preview" }
    },
    {
      provider: "openai",
      api_key: process.env.OPENAI_API_KEY,
      override_params: { model: "gpt-4.1" }
    }
  ]
};

const response = await portkey.withOptions({ config }).chat.completions.create({
  messages: [{ role: "user", content: "Write a React component." }]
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
  -H "x-portkey-provider: google" \
  -H "Authorization: Bearer $GOOGLE_API_KEY" \
  -d '{
    "model": "gemini-3.1-pro-preview",
    "max_tokens": 4096,
    "messages": [{
      "role": "user",
      "content": "Summarize the latest trends in specific hardware optimized for AI."
    }]
  }'
```

---

## Notes

- **Model ID:** `gemini-3.1-pro-preview`
- **Dashboard:** All calls logged at [app.portkey.ai](https://app.portkey.ai)
- **Docs:** [portkey.ai/docs](https://portkey.ai/docs/)
- **GitHub:** [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
