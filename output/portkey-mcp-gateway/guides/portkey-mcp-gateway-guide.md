# Portkey AI Integration Guide: MCP Gateway setup

## Quick Start

The fastest path to connecting your AI agents to internal Model Context Protocol (MCP) servers securely is through Portkey. Instead of giving agents direct access to databases, route them through the AI Gateway.

```python
import os
from portkey_ai import Portkey

# Connect agents to MCP tools via Portkey
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY"),
    virtual_key="your-mcp-gateway-vkey" 
)

# Agent calls a tool, Portkey proxies securely
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Fetch Q3 metrics from internal db"}]
)

print(response.choices[0].message.content)
```

## Installation

Install the Portkey SDK via your package manager:

**Python:**
```bash
pip install portkey-ai
```

**Node.js / TypeScript:**
```bash
npm install portkey-ai
```

## Authentication

Every request to the MCP Gateway requires two authentications:
1. `api_key`: Your Portkey API Key (authenticates you to Portkey for logs/RBAC).
2. `Authorization`: Your Provider API Key (authenticates you to OpenAI/Anthropic/etc. for inference).

**Python:**
```python
client = Portkey(
    api_key="pk-***",
    provider="openai",
    Authorization="sk-***"
)
```

**cURL:**
```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "x-portkey-api-key: pk-***" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer sk-***"
```

## Core Operations

### Executing Agent Tool Calls

When you route an agent through the MCP Gateway via a `virtual_key`, the LLM automatically gets access to the tool definitions managed by Portkey.

```python
response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a database agent."},
        {"role": "user", "content": "List the top 5 customers."}
    ]
)
print(response.choices[0].message.content)
```

## Advanced Features

### Semantic Caching for Read-Heavy MCP Tools

If your agents frequently query the same data (e.g., "What is the employee handbook policy on PTO?"), cache the responses to save latency and token costs.

```python
# Enable semantic caching
client = client.with_options(
    config={"cache": {"mode": "semantic"}}
)
```

### Automatic Fallbacks

Ensure your agents stay online even if the primary LLM provider fails.

```python
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai", "override_params": {"model": "gpt-4o"}},
        {"provider": "anthropic", "override_params": {"model": "claude-sonnet-4-20250514"}}
    ]
}

resilient_client = client.with_options(config=config)
```

## Framework Integration

Portkey's MCP Gateway integrates perfectly with standard agent frameworks.

### OpenAI Agents (Python)

Portkey's Python SDK is a drop-in wrapper around the OpenAI SDK. Simply replace `from openai import OpenAI` with the Portkey instantiation. The rest of your agent logic remains untouched.

### CrewAI Integration

If using CrewAI, you can set Portkey up by overriding the base URL:

```python
import os
os.environ["OPENAI_API_KEY"] = "sk-***"
os.environ["OPENAI_API_BASE"] = "https://api.portkey.ai/v1"
os.environ["OPENAI_DEFAULT_HEADERS"] = '{"x-portkey-api-key": "pk-***", "x-portkey-provider": "openai"}'

from crewai import Agent

# This agent now routes through Portkey
researcher = Agent(
    role="Researcher",
    goal="Find internal data",
    backstory="You are an expert analyst.",
    allow_delegation=False
)
```

## Error Handling

Common errors when integrating the MCP Gateway:

### `401 Unauthorized`
- **Cause**: Missing `PORTKEY_API_KEY` or Provider Key.
- **Fix**: Ensure both are passed in the client instantiation.

### `403 Forbidden` (Tool Access Denied)
- **Cause**: The Virtual Key used does not have RBAC permissions to execute the requested MCP tool.
- **Fix**: Grant the appropriate permissions to the Virtual Key in the Portkey Control Panel.

### `502 Bad Gateway` (MCP Server Unreachable)
- **Cause**: Portkey cannot reach your internal MCP server.
- **Fix**: Check your network firewalls and ensure your MCP server is open to Portkey's IP addresses.

## Reference

- **Full API Docs**: [portkey.ai/docs](https://portkey.ai/docs/)
- **Pricing**: [portkey.ai/pricing](https://portkey.ai/pricing)
- **GitHub**: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
- **Dashboard**: [app.portkey.ai](https://app.portkey.ai)
