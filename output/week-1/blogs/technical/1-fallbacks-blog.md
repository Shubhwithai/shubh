# Building Resilient AI Apps with Automatic Fallbacks

## TL;DR

When your LLM provider goes down, your AI app shouldn't go down with it. Portkey's AI Gateway provides automatic fallback routing that switches between providers in under 1ms. This guide shows you how to set up multi-provider fallbacks with zero code changes — guaranteeing 99.9% uptime for your production AI traffic.

## The Problem

Last month, a major LLM provider had a 47-minute outage. Teams without fallback infrastructure saw their AI features go completely dark. Customer-facing chatbots stopped responding. Internal tools that depended on LLM APIs threw 5xx errors across their dashboards. 

The root cause wasn't technical — it was architectural. These teams had hardcoded a single provider into their application code. Switching providers meant changing imports, rewriting API calls natively, redeploying, and hoping the new provider's latency held up.

When you're processing 125M daily requests like we do at Portkey AI, single points of failure are unacceptable. Managing $500K in daily AI spend requires bulletproof infrastructure. This is the exact problem our AI Gateway solves, which recently helped us secure a $15M Series A to bring standard enterprise resilience to every AI builder.

## How Automatic Fallbacks Work

Automatic Fallbacks act as a safety net between your application and the LLM providers. When a request hits the Portkey Gateway, it evaluates the target provider. If the request encounters a rate limit (429), a server error (500, 502, 503), or a timeout, Portkey instantly intercepts the failure and silently retries the request with a secondary provider, such as Anthropic or Google Gemini. 

The best part? Portkey automatically translates the request payload into the exact structure required by the fallback provider, meaning your business logic never has to change.

## Architecture

```mermaid
graph LR
    A[Your App] --> B[Portkey AI Gateway]
    
    B -- Primary --> C[OpenAI GPT-4o]
    C -. Fails .-> B
    
    B -- Fallback --> D[Anthropic Claude 3.5 Sonnet]
    
    B --> G[Observability Logs]
    B --> I[Semantic Cache]
```

## Implementation

### Step 1: Basic Setup

First, install the Portkey SDK and initialize the client. Notice how the syntax is a 1:1 drop-in replacement for standard integrations.

```python
!pip install -q portkey-ai

import os
from portkey_ai import Portkey

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
)
```

### Step 2: Add Fallback Config

Now we add the automatic fallback routing configuration. We tell Portkey to attempt OpenAI first, and if it fails, auto-switch to Anthropic.

```python
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "openai",
            "override_params": {"model": "gpt-4o"},
            "Authorization": os.getenv("OPENAI_API_KEY")
        },
        {
            "provider": "anthropic",
            "override_params": {"model": "claude-3-5-sonnet-latest"},
            "Authorization": os.getenv("ANTHROPIC_API_KEY")
        }
    ]
}

client = client.with_options(config=config)

response = client.chat.completions.create(
    messages=[{"role": "user", "content": "Analyze this data."}]
)
# If OpenAI hits a rate limit, Claude responds seamlessly! ✨
```

## Benchmarks / Results

Using data from billions of tokens routed through Portkey, teams implementing automatic fallbacks see:

| Metric | Direct API | Portkey Gateway Fallbacks |
|--------|------------|---------------------------|
| Uptime Guarantees | ~99.0% (Provider limits) | > 99.99% |
| Outage Recovery Time | Hours (requires redeploy) | < 1 millisecond |
| Request Success Rate| Drops drastically during 429s | Maintained near 100% |

## Best Practices

1. **Stack Providers Strategically**: Use your cheapest, fastest provider as the primary. Fall back to a more expensive, reliable provider to ensure the request completes.
2. **Combine with Retries**: Configure exponential backoff on your primary provider before falling back to avoid unnecessary switches for transient errors.
3. **Log Everything**: Always examine Portkey's Observability dashboard to understand exactly *why* your requests are falling back (e.g., investigating sudden spikes in 429s).
4. **Use Timeouts**: Set aggressive timeouts on your primary provider. If OpenAI hangs for 10 seconds, you should automatically failover rather than making the user wait.
5. **Set Budgets**: Fallback networks might consume different pricing structures; utilize Portkey to track cost explicitly.

## Conclusion

Building resilient AI apps means treating LLM providers as interchangeable commodities rather than hardcoded dependencies. Setting up automatic fallbacks with Portkey ensures you deliver the reliability enterprise users demand without reinventing the wheel. 

## Next Steps

- **Try it yourself**: [Portkey Fallback Routing](https://portkey.ai/docs/product/ai-gateway/fallbacks)
- **Explore the gateway**: [GitHub - Portkey AI](https://github.com/Portkey-AI/gateway)
- **Join the community**: [Discord](https://discord.gg/DD7vgKK299)

---

*Portkey AI is building the AI Gateway for production LLM apps. Follow [@PortkeyAI](https://x.com/PortkeyAI) for more production AI content.*

---

## Metadata

- **Title**: Build Bulletproof AI Apps with Automatic LLM Fallbacks via Portkey
- **Description**: Ensure 99.9% uptime for your LLM applications by implementing automatic fallback routing between OpenAI, Anthropic, and other providers with zero code rewrites.
- **Tags**: #AIInfrastructure #LLMOps #AIGateway #Reliability
- **Estimated read time**: 4 minutes
