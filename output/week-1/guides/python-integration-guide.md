# Portkey AI Integration Guide: Python

## Quick Start

Getting started with Portkey in Python is designed to be the fastest path from your idea to a reliable, production-ready AI request. The SDK serves as a unified gateway to 250+ LLMs.

1. **Install the package:**
```bash
pip install -qU portkey-ai
```

2. **Your first request:**
```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY")
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello World!"}]
)
print(response.choices[0].message.content)
```

## Installation

We strictly recommend keeping the SDK up-to-date to access newer provider endpoints.

```bash
pip install portkey-ai
```
> The `portkey-ai` library supports Python 3.9+.

## Authentication

All operations require a `PORTKEY_API_KEY`. The provider's key is passed explicitly via `Authorization` or configured in a virtual key stored safely on Portkey's dashboard.

```python
# Assuming Virtual Keys are configured in your Portkey Dashboard:
client = Portkey(
    api_key="pk-***", 
    virtual_key="vk-***" # Abstracts the provider completely
)
```

## Core Operations

### Chat Completions
The standard paradigm compatible directly with OpenAI SDK patterns.

```python
chat_completion = client.chat.completions.create(
    model="claude-3-5-sonnet-latest", # Works seamlessly for Anthropic natively!
    messages=[
        {"role": "system", "content": "You are a poetic assistant."},
        {"role": "user", "content": "Explain AI Gateways."}
    ]
)
```

### Streaming
Stream responses chunk-by-chunk for low latency UI updates.

```python
stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Count to 10."}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="")
```

### Embeddings
Easily map textual data through any provider.

```python
embeddings = client.embeddings.create(
    input="The rapid growth of AI infrastructure...",
    model="text-embedding-3-small"
)
```

## Advanced Features

Portkey uniquely supports appending routing configs directly into your Python operations through the `with_options` method. This handles fallbacks, caching, and guardrails without altering underlying business logic.

```python
# 1. Provide routing config configuration
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai", "override_params": {"model": "gpt-4o"}},
        {"provider": "anthropic", "override_params": {"model": "claude-3-haiku-20240307"}}
    ],
    "cache": {"mode": "semantic"},
    "retry": {"attempts": 3}
}

# 2. Append options and execute
resilient_client = client.with_options(config=config)

resilient_client.chat.completions.create(
    messages=[{"role": "user", "content": "Provide the daily summary."}]
)
```

## Framework Integration

You can integrate Portkey instantly if you are already using OpenAI's official Python SDK explicitly or within frameworks like **FastAPI** or **Django**.

Simply modify the `OpenAI` client initialization:

```python
from openai import OpenAI
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        provider="openai",
        api_key=os.getenv("PORTKEY_API_KEY")
    )
)
```

## Error Handling

Robust deployments demand catching and analyzing errors. Utilizing the Portkey SDK throws standardized, clear exceptions.

```python
from portkey_ai import APIError, AuthenticationError

try:
    client.chat.completions.create(
        model="gpt-4",
        messages=[{"role": "user", "content": "Hello"}]
    )
except AuthenticationError as e:
    print("Check your Portkey or Provider API Key.")
except APIError as e:
    print(f"Server-side error caught natively: {e}")
```

## Reference

Need a deeper dive into all supported parameters and configurations?

- [Portkey Master API Reference](https://portkey.ai/docs/api-reference)
- [Managing Python Configurations](https://portkey.ai/docs/product/ai-gateway/universal-api)
- [Open Source Gateway GitHub](https://github.com/Portkey-AI/gateway)
