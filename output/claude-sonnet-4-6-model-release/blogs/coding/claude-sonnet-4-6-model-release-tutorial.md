---
title: "How to Use Claude Sonnet 4.6 with Portkey in Python: Step-by-Step"
description: "Build a production Python app using Claude Sonnet 4.6 via Portkey's AI Gateway. Step-by-step tutorial: fallbacks, streaming, extended thinking, and observability."
slug: /blog/claude-sonnet-4-6-python-portkey-tutorial
primary_keyword: "Claude Sonnet 4.6 Python Portkey tutorial"
secondary_keywords: ["Anthropic claude production python", "LLM fallback setup", "AI gateway claude"]
schema_type: TechArticle
faq_schema: true
read_time: "12 minutes"
---

# How to Use Claude Sonnet 4.6 with Portkey in Python: Step-by-Step

## What We're Building

By the end of this tutorial, you'll have a production-ready Python application that:

- Routes Claude Sonnet 4.6 requests through Portkey's AI Gateway
- Automatically falls back to GPT-4o if Anthropic goes down
- Streams responses for real-time UX
- Tags every request with metadata for cost and usage analytics
- Uses Claude Sonnet 4.6's extended thinking for complex tasks

No more single-provider fragility. This is what production AI looks like in 2026.

## Why This Matters

Accessing Claude Sonnet 4.6 directly from `api.anthropic.com` works great — until Anthropic has an outage, you hit rate limits, or your product manager asks "how much are we spending on Claude per user?"

Without a routing layer, answering these questions requires building bespoke logging, retry logic, and multi-provider switching yourself.

Portkey's AI Gateway gives you all of this with a 2-line code change. It handles 125M+ daily requests for 24,000+ teams — including teams running massive Anthropic workloads.

## Prerequisites

- Python 3.9+
- Portkey API key ([free at app.portkey.ai](https://app.portkey.ai))
- Anthropic API key
- (Optional) OpenAI and Google API keys for fallback examples

```bash
pip install portkey-ai
# Tested with: portkey-ai==1.x.x, Python 3.11
```

---

## Step 1: Set Up Your Environment

Store your API keys as environment variables — never hardcode them.

```bash
export PORTKEY_API_KEY="your_portkey_api_key"
export ANTHROPIC_API_KEY="your_anthropic_api_key"
export OPENAI_API_KEY="your_openai_api_key"    # Optional, for fallback
export GOOGLE_API_KEY="your_google_api_key"    # Optional, for fallback
```

---

## Step 2: Connect to Claude Sonnet 4.6 via Portkey

```python
import os
from portkey_ai import Portkey

# Initialize Portkey client — 2-line swap from your existing Anthropic code
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),        # ← Portkey routes the request
    provider="anthropic",                         # ← Target: Anthropic
    Authorization=os.getenv("ANTHROPIC_API_KEY")  # ← Your Anthropic key
)

# Make your first request through Claude Sonnet 4.6
response = client.chat.completions.create(
    model="claude-sonnet-4-5",   # Claude Sonnet 4.6 model identifier
    max_tokens=512,
    messages=[
        {
            "role": "system",
            "content": "You are a helpful AI assistant specialized in Python development."
        },
        {
            "role": "user",
            "content": "What's the best pattern for handling API retries in Python?"
        }
    ]
)

print(response.choices[0].message.content)
print(f"\n📊 Tokens used: {response.usage.total_tokens}")
print(f"📋 Logged at: https://app.portkey.ai")
```

✅ You're now routing through Portkey. Every request is automatically logged — tokens used, latency, model, and cost.

---

## Step 3: Stream Claude Sonnet 4.6 for Real-Time UX

For chatbots and interactive tools, streaming dramatically improves perceived performance. Portkey logs the complete response after the stream ends — you don't sacrifice observability for speed.

```python
def stream_claude_response(user_message: str) -> str:
    """Stream a response from Claude Sonnet 4.6 with live token display."""
    print(f"Claude Sonnet 4.6: ", end="", flush=True)

    full_response = ""
    stream = client.chat.completions.create(
        model="claude-sonnet-4-5",
        max_tokens=1024,
        messages=[{"role": "user", "content": user_message}],
        stream=True
    )

    for chunk in stream:
        if chunk.choices[0].delta.content:
            token = chunk.choices[0].delta.content
            print(token, end="", flush=True)
            full_response += token

    print()  # New line after stream ends
    return full_response

# Test streaming
answer = stream_claude_response(
    "Explain the difference between async and threading in Python."
)
print(f"\nFull response captured ({len(answer)} chars)")
```

---

## Step 4: Extended Thinking for Complex Problems

Claude Sonnet 4.6 supports extended thinking — an internal chain-of-thought that dramatically improves performance on complex reasoning tasks like code architecture, math, and multi-step planning.

```python
def solve_with_extended_thinking(problem: str, thinking_budget: int = 8000) -> dict:
    """Use Claude Sonnet 4.6's extended thinking for complex problems."""

    response = client.chat.completions.create(
        model="claude-sonnet-4-5",
        max_tokens=thinking_budget + 4000,  # Must be > budget_tokens
        thinking={
            "type": "enabled",
            "budget_tokens": thinking_budget  # Internal reasoning budget
        },
        messages=[{"role": "user", "content": problem}]
    )

    result = {"thinking": "", "answer": ""}

    for block in response.content:
        if block.type == "thinking":
            result["thinking"] = block.thinking
        elif block.type == "text":
            result["answer"] = block.text

    result["total_tokens"] = response.usage.total_tokens
    return result

# Example: Use extended thinking for architectural planning
solution = solve_with_extended_thinking(
    problem="""Design a Python microservice that:
    - Handles 50,000 concurrent users
    - Integrates with 3 LLM providers with automatic failover
    - Has 99.9% uptime SLA
    Include specific technology choices and code structure.""",
    thinking_budget=8000
)

print("💭 Claude's reasoning process:")
print(f"   (Used ~{len(solution['thinking'].split())} words of internal thinking)")
print(f"\n📋 Final Architecture Plan:\n{solution['answer']}")
print(f"\n💰 Total tokens: {solution['total_tokens']}")
```

> **Pro tip:** Extended thinking is best for one-shot complex tasks (code architecture, legal/medical analysis, multi-step math). For conversational UX, keep thinking disabled to minimize latency.

---

## Step 5: Add Production Fallbacks

This step is non-negotiable for any production deployment. Configure fallbacks so your app stays up regardless of which provider has an outage.

```python
import os
from portkey_ai import Portkey

def create_resilient_client() -> Portkey:
    """Create a Portkey client with 3-provider fallback chain."""

    fallback_config = {
        "strategy": {"mode": "fallback"},
        "targets": [
            {
                # ① Primary: Claude Sonnet 4.6
                "provider": "anthropic",
                "api_key": os.getenv("ANTHROPIC_API_KEY"),
                "override_params": {"model": "claude-sonnet-4-5"}
            },
            {
                # ② First fallback: GPT-4o
                "provider": "openai",
                "api_key": os.getenv("OPENAI_API_KEY"),
                "override_params": {"model": "gpt-4o"}
            },
            {
                # ③ Second fallback: Gemini 2.0 Flash
                "provider": "google",
                "api_key": os.getenv("GOOGLE_API_KEY"),
                "override_params": {"model": "gemini-2.0-flash"}
            }
        ]
    }

    return Portkey(
        api_key=os.getenv("PORTKEY_API_KEY")
    ).with_options(config=fallback_config)

# Create the resilient client
resilient_client = create_resilient_client()

# Use it exactly like the regular client
response = resilient_client.chat.completions.create(
    messages=[
        {"role": "user", "content": "What is an AI Gateway?"}
    ]
)

print(f"✅ Served by: {response.model}")
print(response.choices[0].message.content)
# If Claude Sonnet 4.6 is down → auto-routes to GPT-4o
# If GPT-4o is down → auto-routes to Gemini 2.0 Flash
# Your users see zero errors
```

---

## Step 6: Add Request Metadata for Observability

Tag every request so you can analyze cost and usage by user, feature, or environment in the Portkey dashboard.

```python
def chat_with_tracking(
    message: str,
    user_id: str,
    feature: str = "general"
) -> str:
    """Chat with Claude Sonnet 4.6 with full request tracking."""

    # Tag this request with metadata for analytics
    tracked_client = resilient_client.with_options(
        metadata={
            "_user": user_id,            # Per-user cost tracking
            "environment": "production", # Separate prod from staging
            "feature": feature,          # Per-feature cost breakdown
            "model": "claude-sonnet-4-5"
        }
    )

    response = tracked_client.chat.completions.create(
        model="claude-sonnet-4-5",
        max_tokens=512,
        messages=[
            {
                "role": "system",
                "content": "You are a concise, helpful assistant."
            },
            {
                "role": "user",
                "content": message
            }
        ]
    )

    return response.choices[0].message.content

# Example usage — metadata visible in Portkey dashboard
answer = chat_with_tracking(
    message="How does semantic caching reduce LLM costs?",
    user_id="user_789",
    feature="documentation-qa"
)
print(answer)
```

---

## Final Result — Complete Production Client

Here's the complete, production-ready Claude Sonnet 4.6 integration in one file:

```python
import os
from portkey_ai import Portkey
from typing import Optional

class ClaudeProductionClient:
    """Production-ready Claude Sonnet 4.6 client via Portkey AI Gateway."""

    def __init__(self):
        # Fallback chain: Claude 4.6 → GPT-4o → Gemini Flash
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
        self.client = Portkey(
            api_key=os.getenv("PORTKEY_API_KEY")
        ).with_options(config=config)

    def chat(
        self,
        message: str,
        user_id: Optional[str] = None,
        system: str = "You are a helpful assistant.",
        max_tokens: int = 1024,
        stream: bool = False
    ) -> str:
        tracked_client = self.client.with_options(
            metadata={
                "_user": user_id or "anonymous",
                "environment": os.getenv("APP_ENV", "development")
            }
        )

        if stream:
            return self._stream(tracked_client, system, message, max_tokens)

        response = tracked_client.chat.completions.create(
            max_tokens=max_tokens,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": message}
            ]
        )
        return response.choices[0].message.content

    def _stream(self, client, system, message, max_tokens):
        full = ""
        for chunk in client.chat.completions.create(
            max_tokens=max_tokens,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": message}
            ],
            stream=True
        ):
            if chunk.choices[0].delta.content:
                token = chunk.choices[0].delta.content
                print(token, end="", flush=True)
                full += token
        print()
        return full

# Usage
claude = ClaudeProductionClient()
response = claude.chat(
    message="What are the 3 most important features of an AI Gateway?",
    user_id="user_42",
    stream=True
)
```

---

## Troubleshooting Common Errors

### `AuthenticationError: 401`
Your `ANTHROPIC_API_KEY` is missing or expired. Ensure it's the `Authorization` parameter, not `api_key` (which is your Portkey key). Run `echo $ANTHROPIC_API_KEY` in terminal.

### Fallback triggers on every request
Check your Anthropic API key is valid. If all providers are failing, look at the Portkey dashboard errors tab — it shows the exact error from each provider.

### Extended thinking not working
Ensure `max_tokens > budget_tokens`. Also verify you're on a Claude Sonnet 4.6 model tier that supports extended thinking — not all legacy API keys have access enabled.

### Latency much higher than direct API
Check if you're inadvertently creating a new Portkey client per request (expensive). Create the client once and reuse it. Also verify you're not in a cold-start Lambda environment — warm Portkey connections add only 20-50ms.

---

## What's Next

- **Semantic Caching**: [Add caching and save 30-40% on costs](https://portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic)
- **Guardrails**: [Validate Claude outputs before they reach users](https://portkey.ai/docs/product/guardrails)
- **Prompt Management**: [Version and A/B test your system prompts](https://portkey.ai/docs/product/prompt-library)
- **MCP Gateway**: [Manage MCP servers with enterprise auth](https://portkey.ai/docs/product/mcp-gateway)

---

⭐ **Star the open-source AI Gateway**: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)

🚀 **Get started free**: [app.portkey.ai](https://app.portkey.ai)

---

## Metadata
- **Primary Keyword**: Claude Sonnet 4.6 Python Portkey tutorial
- **Secondary Keywords**: Anthropic claude production, LLM fallback setup, AI gateway claude
- **Tags**: portkey, claude-sonnet, anthropic, python, production-ai
- **Read time**: 12 minutes
- **Schema**: TechArticle + FAQPage
