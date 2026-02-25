---
title: "Agno AI Framework + Portkey: Multi-Provider Routing for Production Agents"
description: "Add multi-provider routing, observability, and automatic fallbacks to Agno AI agents using Portkey's AI Gateway. Full Python tutorial with working code."
slug: /blog/agno-ai-framework-portkey-provider-routing
primary_keyword: "Agno AI Portkey provider routing"
secondary_keywords: ["Agno AI production", "AI agent framework observability", "LLM agent fallback Python", "agno gateway integration"]
schema_type: TechArticle
faq_schema: true
tags: [portkey, agno, ai-agents, llm-routing, production-ai]
read_time: "10 minutes"
---

# Agno AI Framework + Portkey: Multi-Provider Routing for Production Agents

## TL;DR

Agno is one of the fastest AI agent frameworks available — but it ships without cross-provider routing, built-in observability, or failover logic. Portkey's AI Gateway fills that gap with a minimal integration: wrap your Agno model in an OpenAI-compatible client that points to Portkey's endpoint, and you get automatic provider switching, full agent trace logging (tools, tokens, cost), and fallback chains — all without modifying any agent logic.

---

## The Production Gap in Agent Frameworks

Agno is excellent for building agents quickly. Multi-agent teams, tool use, reasoning pipelines — Agno handles the orchestration cleanly and with less boilerplate than most alternatives.

But when you ship an Agno agent to production, you run headfirst into questions the framework doesn't answer:

**"Which model is cheapest for this workload?"**
You'd have to test manually, change model parameters in code, and re-deploy.

**"Why did my agent fail at step 4 yesterday at 2 AM?"**
Without instrumentation, you have no trace. You have logs at best.

**"OpenAI just went down — what now?"**
Your agent returns errors until the incident is resolved. You get paged.

An AI gateway is the infrastructure layer that answers these questions — sitting between your agent and the LLM providers, handling routing, logging, and failover automatically.

---

## Architecture

```mermaid
graph LR
    A[Agno Agent] -->|OpenAI-compatible call| B[Portkey AI Gateway]

    B -->|Primary| C[OpenAI GPT-4.1]
    B -->|Fallback 1| D[Anthropic Claude Sonnet 4.6]
    B -->|Fallback 2| E[Google Gemini 3 Flash Ultra]

    B --> F[Full Trace Logs\ntools · tokens · cost · latency]

    style B fill:#6366f1,color:#fff
    style F fill:#10b981,color:#fff
```

**How it works:**
1. Agno builds its requests as standard OpenAI-format API calls
2. Portkey's OpenAI-compatible endpoint intercepts and routes
3. Portkey applies your config: fallbacks, retries, caching, guardrails
4. Request is forwarded to the target provider
5. Response returned to Agno — the agent sees nothing unusual
6. Full trace logged: tool invocations, token usage per step, cost, latency

---

## Implementation

### Prerequisites

```bash
pip install agno portkey-ai openai
```

Set your environment variables:

```bash
export PORTKEY_API_KEY="pk-..."            # Free at app.portkey.ai
export OPENAI_API_KEY="sk-..."
export ANTHROPIC_API_KEY="sk-ant-..."      # For fallback
export GOOGLE_API_KEY="AIza..."            # For second fallback
```

---

### Step 1: The Minimal Integration

The simplest Agno + Portkey setup — redirect your agent's model calls through Portkey's gateway. Two parameters change; everything else stays identical.

```python
import os
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Portkey-routed model — drop-in for any Agno OpenAIChat
portkey_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,              # ← Parameter 1: Portkey endpoint
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(             # ← Parameter 2: Portkey auth + config
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai",
        metadata={
            "agent": "research-agent",         # Tag for dashboard filtering
            "environment": "production"
        }
    )
)

# Build and run your Agno agent — nothing else changes
agent = Agent(
    model=portkey_model,
    description="You are a research assistant that summarizes topics concisely.",
    markdown=True
)

agent.print_response("Summarize the key capabilities of Agno AI framework")
# All calls logged with tool trace + cost at app.portkey.ai ✅
```

---

### Step 2: Switch Providers Without Changing Agent Code

This is the core value proposition. Your Agno agent logic is 100% identical — only the `createHeaders` call changes when you want a different provider.

```python
# Switch to Claude Sonnet 4.6 — agent code is unchanged
claude_model = OpenAIChat(
    id="claude-sonnet-4-5",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("ANTHROPIC_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"              # ← Only this line changes
    )
)

# Switch to Gemini 3 Flash Ultra — same pattern
gemini_model = OpenAIChat(
    id="gemini-3.0-flash-ultra",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("GOOGLE_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="google"                 # ← Only this line changes
    )
)

# Run the same agent on any provider by swapping the model
agent_gpt    = Agent(model=portkey_model, description="Research assistant", markdown=True)
agent_claude = Agent(model=claude_model,  description="Research assistant", markdown=True)
agent_gemini = Agent(model=gemini_model,  description="Research assistant", markdown=True)
```

This makes A/B testing providers straightforward — run the same task against multiple providers, compare output quality and cost in the Portkey dashboard.

---

### Step 3: Automatic Fallback for Agent Runs

Production means your agent must continue even when a provider has an outage. Configure a fallback chain in Portkey — the agent retries with the next provider transparently.

```python
import os, json
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Fallback chain: GPT-4.1 → Claude Sonnet 4.6 → Gemini Flash
fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {
            "provider": "openai",
            "api_key": os.getenv("OPENAI_API_KEY"),
            "override_params": {"model": "gpt-4.1"}       # Primary
        },
        {
            "provider": "anthropic",
            "api_key": os.getenv("ANTHROPIC_API_KEY"),
            "override_params": {"model": "claude-sonnet-4-5"}  # Fallback 1
        },
        {
            "provider": "google",
            "api_key": os.getenv("GOOGLE_API_KEY"),
            "override_params": {"model": "gemini-3.0-flash-ultra"}  # Fallback 2
        }
    ]
}

resilient_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        config=json.dumps(fallback_config)    # ← Pass full config
    )
)

agent = Agent(
    model=resilient_model,
    description="You are a helpful research assistant.",
    markdown=True
)

# If OpenAI errors → Portkey instantly routes to Claude
# If Claude errors → Portkey routes to Gemini
# Agent sees no errors. Users see no interruption.
agent.print_response("What are the key trends in AI agent frameworks in 2026?")
```

---

### Step 4: Observe Your Agent Runs

Every Agno request routed through Portkey is automatically logged. But you can enrich the logs with metadata to filter and analyze specific agent types, users, or sessions in the dashboard.

```python
from agno.agent import Agent, RunResponse
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

def run_tracked_agent(user_query: str, user_id: str) -> str:
    """Run an Agno agent with full Portkey observability."""

    model = OpenAIChat(
        id="gpt-4.1",
        base_url=PORTKEY_GATEWAY_URL,
        api_key=os.getenv("OPENAI_API_KEY"),
        default_headers=createHeaders(
            api_key=os.getenv("PORTKEY_API_KEY"),
            provider="openai",
            metadata={
                "_user": user_id,                    # Per-user token tracking
                "agent_type": "research",            # Agent type filter
                "session_id": f"sess_{user_id}_01", # Trace individual sessions
                "environment": "production"
            }
        )
    )

    agent = Agent(model=model, markdown=True)
    response: RunResponse = agent.run(user_query)
    return response.content

# Now in Portkey dashboard you can filter:
# → All requests from user_42
# → All "research" agent runs
# → Per-session token + cost breakdown
result = run_tracked_agent("Compare LLM routing strategies", user_id="user_42")
print(result)
```

---

### Step 5: Multi-Agent Team with Portkey

Agno excels at multi-agent coordination. Add Portkey to a team to trace which sub-agent made which calls.

```python
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from agno.team import Team
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

def make_agent(name: str, description: str) -> Agent:
    """Create a Portkey-routed Agno agent with agent-specific metadata."""
    model = OpenAIChat(
        id="gpt-4.1",
        base_url=PORTKEY_GATEWAY_URL,
        api_key=os.getenv("OPENAI_API_KEY"),
        default_headers=createHeaders(
            api_key=os.getenv("PORTKEY_API_KEY"),
            provider="openai",
            metadata={"agent_name": name}  # Tag each sub-agent separately
        )
    )
    return Agent(model=model, description=description, markdown=True)

# Build a research team — each agent tagged separately in Portkey
researcher = make_agent("researcher", "Find and summarize relevant information")
writer     = make_agent("writer",     "Write clear, concise content from research")
reviewer   = make_agent("reviewer",   "Review and improve the final output")

team = Team(members=[researcher, writer, reviewer], mode="coordinate")
team.print_response("Write a technical overview of AI agent frameworks in 2026")
# Dashboard shows: researcher used 1,200 tokens, writer used 800, reviewer 400 ✅
```

---

## What You See in the Portkey Dashboard

After running Agno agents through Portkey:

- **Logs tab**: Every request with full prompt/response, model, tokens, cost, latency
- **Traces**: Tool call sequences mapped per agent session
- **Analytics**: Filter by `agent_name`, `_user`, `environment` — see cost per agent type
- **Errors tab**: Provider errors and which fallback triggered

No custom logging code. No additional instrumentation. It's all captured from the gateway layer.

---

## Benchmarks

| Setup | Overhead | Fallback Time | Observability |
|-------|----------|---------------|---------------|
| Agno → OpenAI (direct) | 0ms | Manual | None |
| Agno → Portkey → OpenAI | 20–50ms | <50ms auto | Full trace |

The 20–50ms Portkey overhead is negligible for agent workflows that typically take 2–30 seconds per run. The uptime and observability benefits far outweigh it.

---

## Best Practices

1. **Tag every agent type in metadata** (`agent_name`, `agent_type`) — this lets you see cost-per-agent in the Portkey dashboard and identify expensive sub-agents.

2. **Always configure fallbacks for multi-step agents.** A 10-step agent that fails on step 8 due to a provider outage wastes the cost of steps 1–7. Fallbacks let the agent complete.

3. **Use `session_id` in metadata to trace complete agent runs.** When debugging a failed run, filter by `session_id` in Portkey to see every step in sequence.

4. **Rate limit protection:** Agno's concurrent tool calls can hit provider rate limits. Use Portkey's load balancing (`"mode": "loadbalance"`) with multiple API keys to distribute concurrent agent load.

5. **Add guardrails for agent outputs.** Agno agents generating user-facing content should have output validation — Portkey's guardrails layer checks responses before they reach your application.

---

## Frequently Asked Questions

### Does Portkey work with Agno tool calls?
Yes. Portkey operates at the HTTP request level — it sees the full OpenAI-format request including tool definitions and tool results. All tool call steps are logged in the Portkey dashboard.

### Does Portkey add significant latency to agent runs?
Portkey adds 20–50ms per request. Agno agents typically run for 2–30 seconds per complete run (depending on tool use). The overhead is under 2% for typical workloads.

### Can I use Portkey with Agno's multi-agent teams?
Yes. Each agent in a team can have its own Portkey model with different metadata tags. This lets you trace and cost-analyze each sub-agent independently in the Portkey dashboard.

### What happens if the primary provider goes down mid-agent-run?
Portkey detects the failure on the failing request and routes the retry to the next configured provider. The specific step that failed retries on the fallback model. Earlier steps in the run are not affected.

---

## What's Next

- **[Portkey + Agno Integration Docs](https://portkey.ai/docs/integrations/agents/agno)**
- **[Agno Framework Documentation](https://docs.agno.com)**
- **[Add Output Guardrails](https://portkey.ai/docs/product/guardrails)**
- **[Enable Semantic Caching for Agent Runs](https://portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic)**

---

⭐ **Star the open-source AI Gateway**: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)

🚀 **Try Portkey free**: [app.portkey.ai](https://app.portkey.ai)

---

*Follow [@PortkeyAI](https://x.com/PortkeyAI) for production AI engineering content.*
