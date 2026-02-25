# Agno AI Framework + Portkey Provider Routing — Tweet Thread

## Thread

**Tweet 1 (Hook):**
Agno builds AI agents fast.

Portkey makes them production-ready.

Here's how to add provider routing, full observability, and automatic fallbacks to any Agno agent in 5 minutes. 🧵

---

**Tweet 2:**
The problem with agent frameworks in production:

→ Hardcoded to one LLM provider
→ No visibility into which tools ran, which model responded, what it cost
→ When the provider goes down, your agent goes down

Agno + Portkey solves all three.

---

**Tweet 3:**
Step 1: Connect Portkey to your Agno agent.

Change one line: swap your model import for a Portkey-routed model.

Now every agent run is logged — tool calls, reasoning, latency, cost — in a single dashboard.

[screenshot: code-snippet-1]

---

**Tweet 4:**
Step 2: Route to any of 250+ providers.

Your Agno agent can switch from GPT-4.1 to Claude Sonnet 4.6 to Gemini 3 Flash Ultra.

Zero code change. Just update your Portkey config.

[screenshot: code-snippet-2]

---

**Tweet 5:**
Step 3: Add automatic fallbacks.

If OpenAI goes down during an agent run, Portkey routes mid-run to Claude.

The agent continues. Your users see nothing.

No try/except spaghetti. One config block.

[screenshot: code-snippet-3]

---

**Tweet 6:**
What you get in the Portkey dashboard after every Agno run:

→ Full trace: which tools were called, in what order
→ Token usage per step
→ Total cost per agent session
→ Error rates and model latency

Everything you'd build yourself. Already there.

---

**Tweet 7 (CTA):**
Full cookbook with runnable Agno + Portkey examples:
→ github.com/Portkey-AI/gateway

We process 125M+ LLM requests daily.
Your agents deserve the same infra.

⭐ Star us + follow @PortkeyAI for more production agent patterns.

---

## Code Snippets for Screenshots

### code-snippet-1 — Basic Agno + Portkey Setup
```python
import os
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Wrap your Agno model with Portkey routing
portkey_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai",
        metadata={"agent": "research-agent"}
    )
)

agent = Agent(model=portkey_model, markdown=True)
agent.print_response("Summarize the latest AI news")
# Every tool call + token logged at app.portkey.ai ✨
```

### code-snippet-2 — Switch Providers in One Config
```python
from portkey_ai import createHeaders, PORTKEY_GATEWAY_URL

# Route to Claude instead — zero agent code change
portkey_model = OpenAIChat(
    id="claude-sonnet-4-5",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("ANTHROPIC_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"   # ← Change this one line
    )
)
# Agent code stays identical ✨
```

### code-snippet-3 — Automatic Fallback for Agent Runs
```python
import json
from portkey_ai import createHeaders, PORTKEY_GATEWAY_URL

fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai",
         "api_key": os.getenv("OPENAI_API_KEY"),
         "override_params": {"model": "gpt-4.1"}},
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "override_params": {"model": "claude-sonnet-4-5"}}
    ]
}

portkey_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        config=json.dumps(fallback_config)
    )
)
# Agent continues even if OpenAI goes down ✨
```

---

## Hashtags

#AgnoAI #AIAgents #Portkey #LLM #AIGateway #Python

---

## Posting Notes

- **Best time:** Post alongside any Agno framework update/release for relevance
- **Engagement:** The "agent continues even if OpenAI goes down" angle is high-emotion — lead with that in replies
- **Visual:** Screenshot all 3 code snippets. Clean Python on dark background
- **Tag:** @AgnoAI, @phidata_io or relevant Agno contributors for extended reach
