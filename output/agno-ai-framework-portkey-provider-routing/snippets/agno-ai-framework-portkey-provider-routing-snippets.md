# Agno AI Framework + Portkey Provider Routing — Code Snippets

## Overview
Code snippets for integrating Agno AI agents with Portkey's AI Gateway — covering provider routing, fallbacks, observability metadata, and multi-agent team tracing.

---

## Python

### Installation
```bash
pip install agno portkey-ai openai
```

### Basic Setup — Agno + Portkey (Drop-in Replacement)
```python
import os
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# Portkey-routed model — same API as OpenAIChat, add 2 parameters
portkey_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,          # ← Portkey endpoint
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(         # ← Portkey auth + routing
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai",
        metadata={"agent": "my-agent"}
    )
)

agent = Agent(model=portkey_model, markdown=True)
agent.print_response("What is Agno AI framework?")
# Full trace logged at app.portkey.ai ✨
```

### Switch Providers — Zero Agent Code Change
```python
# GPT-4.1 → Claude Sonnet 4.6 → change only createHeaders provider
claude_model = OpenAIChat(
    id="claude-sonnet-4-5",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("ANTHROPIC_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="anthropic"  # ← Only this changes
    )
)

# Gemini 3 Flash Ultra — same pattern
gemini_model = OpenAIChat(
    id="gemini-3.0-flash-ultra",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("GOOGLE_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="google"  # ← Only this changes
    )
)
# Agent works identically on all 3 providers ✨
```

### Automatic Fallback — Agent Continues on Provider Failure
```python
import os, json
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

# GPT-4.1 → Claude → Gemini on failure
fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai",
         "api_key": os.getenv("OPENAI_API_KEY"),
         "override_params": {"model": "gpt-4.1"}},
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "override_params": {"model": "claude-sonnet-4-5"}},
        {"provider": "google",
         "api_key": os.getenv("GOOGLE_API_KEY"),
         "override_params": {"model": "gemini-3.0-flash-ultra"}}
    ]
}

resilient_model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        config=json.dumps(fallback_config)
    )
)

agent = Agent(model=resilient_model, markdown=True)
agent.print_response("Explain LLM routing strategies")
# If OpenAI fails → instant auto-switch to Claude, then Gemini ✨
```

### Observability — Tag Requests for Dashboard Analytics
```python
# Add metadata for per-user, per-agent cost tracking in Portkey
model = OpenAIChat(
    id="gpt-4.1",
    base_url=PORTKEY_GATEWAY_URL,
    api_key=os.getenv("OPENAI_API_KEY"),
    default_headers=createHeaders(
        api_key=os.getenv("PORTKEY_API_KEY"),
        provider="openai",
        metadata={
            "_user": "user_42",           # Per-user token tracking
            "agent_type": "research",     # Filter by agent type in dashboard
            "session_id": "sess_abc123",  # Trace complete agent sessions
            "environment": "production"
        }
    )
)
agent = Agent(model=model, markdown=True)
# View per-agent costs at app.portkey.ai → Logs → Filter ✨
```

### Multi-Agent Team with Per-Agent Tracing
```python
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from agno.team import Team
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders

def make_agent(name: str, description: str) -> Agent:
    """Create Agno agent with per-agent Portkey metadata tag."""
    model = OpenAIChat(
        id="gpt-4.1",
        base_url=PORTKEY_GATEWAY_URL,
        api_key=os.getenv("OPENAI_API_KEY"),
        default_headers=createHeaders(
            api_key=os.getenv("PORTKEY_API_KEY"),
            provider="openai",
            metadata={"agent_name": name}  # Each sub-agent tagged separately
        )
    )
    return Agent(model=model, description=description, markdown=True)

researcher = make_agent("researcher", "Find and summarize relevant information")
writer     = make_agent("writer",     "Write clear content from the research")

team = Team(members=[researcher, writer], mode="coordinate")
team.print_response("Write an overview of Agno AI framework")
# Dashboard: researcher cost vs writer cost, broken down separately ✨
```

---

## cURL (REST API — Direct Portkey Endpoint)

```bash
# If calling Portkey directly (not through Agno model wrapper)
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "x-portkey-metadata: {\"agent\": \"research-agent\"}" \
  -d '{
    "model": "gpt-4.1",
    "messages": [{"role": "user", "content": "Hello from Agno + Portkey!"}]
  }'
```

---

## Notes

- `PORTKEY_GATEWAY_URL` = `https://api.portkey.ai/v1`
- `createHeaders()` returns the full `x-portkey-*` header set ready for OpenAI SDK `default_headers`
- The `config` parameter in `createHeaders` accepts a JSON string with the full Portkey routing config (fallbacks, retries, caching)
- Every Agno request is logged at [app.portkey.ai](https://app.portkey.ai) — no extra instrumentation needed
- Docs: [portkey.ai/docs/integrations/agents/agno](https://portkey.ai/docs/integrations/agents/agno)
- GitHub: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
