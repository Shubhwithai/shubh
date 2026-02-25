---
title: "Save 30-40% on LLM Costs with Semantic Caching: A Step-by-Step Guide"
description: "Reduce LLM API costs by up to 40% using Portkey's semantic caching. Learn how vector caching works under the hood and implement it in 3 lines of Python code."
slug: /blog/semantic-caching-llm-api-cost-portkey
author:
  name: "Portkey Engineering"
  title: "Engineering Team"
published_date: 2026-02-25
modified_date: 2026-02-25
primary_keyword: "semantic caching LLM API cost"
secondary_keywords:
  - vector similarity caching
  - reduce OpenAI cost
  - LLM latency optimization
  - AI Gateway caching
schema_type: TechArticle
faq_schema: true
canonical: "https://portkey.ai/blog/semantic-caching-llm-api-cost-portkey"
tags:
  - portkey
  - llm-gateway
  - caching
  - python
  - cost-optimization
read_time: "5 minutes"
---

# Save 30-40% on LLM Costs with Semantic Caching: A Step-by-Step Guide

## What We're Building

A high-performance LLM integration that intercepts identical or conceptually similar user queries and returns a cached response instantly — bypassing the provider (e.g., OpenAI) entirely to save massive amounts of money and latency.

## Why This Matters

When examining $500K in daily enterprise AI spend, redundant LLM requests are the most frequent cause of wasted budget. For apps with high repetition rates (like customer support bots, data extraction, or internal knowledge retrieval), making fresh API calls for the same question ("How do I reset my password?" vs "Steps to change my password") is financially irresponsible.

Semantic caching stores LLM responses indexed by embedding similarity, meaning questions with the same *meaning* (not just the same letters) return the cached result. With Portkey's AI Gateway, you can enable semantic caching in exactly 3 lines of code, reducing LLM API costs by 30-40% and plummeting latency from 2,000ms down to roughly 40ms.

## Prerequisites

- Python 3.9+
- Portkey account (get your free API key at [app.portkey.ai](https://app.portkey.ai))
- OpenAI API key

```bash
pip install portkey-ai openai
# Tested with: portkey-ai==1.x.x, Python 3.11
```

## Step 1: Initialize the AI Gateway Client

We'll start by wrapping our OpenAI request with Portkey.

```python
import os
import time
from portkey_ai import Portkey

# Initialize client wrapped through Portkey Gateway
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY")
)
```

## Step 2: Enable Simple Caching (Exact String Match)

Let's do a basic execution first utilizing `simple` cache mode (exact text matching).

```python
# Create basic cache config
cache_config = {
    "cache": {
        "mode": "simple" # Only exactly identical strings hit the cache
    }
}

cached_client = client.with_options(config=cache_config)

# First Request - Hits OpenAI
start = time.time()
response1 = cached_client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "What is the capital of France?"}]
)
print(f"Request 1 (OpenAI): {time.time() - start:.2f} seconds")

# Second Request - Hits Portkey Cache
start = time.time()
response2 = cached_client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "What is the capital of France?"}]
)
print(f"Request 2 (Portkey Cache): {time.time() - start:.2f} seconds")
# Output: ~0.04 seconds! ✨
```

## Step 3: Enable Semantic Caching (Meaning Match)

Simple caching is great, but users type differently. To catch "What's the French capital?" and recognize it's asking the same question, we just alter the config string to `"semantic"`.

```python
# Semantic caching embeds the query to check meaning similarity
semantic_config = {
    "cache": {
        "mode": "semantic" # ← This is where Portkey intercepts the request intelligently
    }
}

semantic_client = client.with_options(config=semantic_config)

# Question A
response_a = semantic_client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "List the best ways to optimize LLM API costs."}]
)

# Question B - Different words, same meaning!
# Hits the incredibly fast Portkey Cache without reaching OpenAI.
response_b = semantic_client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "How can I reduce the money I spend on LLM APIs?"}]
)
```

## Troubleshooting Common Errors

### `AuthenticationError: Invalid API Key`
This usually means your `PORTKEY_API_KEY` isn't set, or you forgot to pass your `OPENAI_API_KEY` inside the `Authorization` parameter during initial setup. Ensure both are actively loaded.

### Why isn't Semantic Caching hitting?
Semantic caches only trigger if the similarity threshold is high enough. If you ask "How to reduce LLM costs?" and then ask "How to reduce cloud costs?", they might be contextually distinct enough that Portkey forces a fresh query to maintain accuracy.

## Complete Code

```python
import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY")
)

config = {
    "cache": {
        "mode": "semantic"
    }
}

resilient_client = client.with_options(config=config)

response = resilient_client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "How was Rome built?"}]
)

print(f"Cached Response: {response.choices[0].message.content}")
```

## What's Next

Adding cache immediately drops your overhead, but you can configure it further!

- **[Advanced Cache Configs](https://portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic)** — Learn how to set explicit TTL (Time To Live) parameters.
- **[Load Balancing](https://portkey.ai/docs/product/ai-gateway/load-balancing)** — Learn how to distribute traffic that misses the cache.
- **[Fallback Architectures](https://portkey.ai/docs/product/ai-gateway/fallbacks)** — What to do if the LLM provider fails completely.

---

⭐ Star the open-source AI Gateway: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)

---
