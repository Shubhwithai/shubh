---
title: "Securing AI Agents with the Portkey MCP Gateway: A Step-by-Step Guide"
description: "Secure your MCP servers from unauthorized AI agents. Learn how to centralize Model Context Protocol management, add RBAC, and enable observability with Portkey."
slug: /blog/securing-ai-agents-mcp-gateway-portkey
author:
  name: "Portkey DevRel"
  title: "AI Engineer"
published_date: 2026-02-25
modified_date: 2026-02-25
primary_keyword: "secure MCP servers AI agents Portkey"
secondary_keywords:
  - "Model Context Protocol gateway"
  - "MCP RBAC"
  - "AI agent security observability"
schema_type: TechArticle
faq_schema: true
canonical: "https://portkey.ai/blog/securing-ai-agents-mcp-gateway-portkey"
og_image: "https://portkey.ai/images/blog/mcp-gateway-cover.png"
tags:
  - portkey
  - llm-gateway
  - mcp
  - ai-agents
  - python
  - security
read_time: "7 minutes"
---

# Securing AI Agents with the Portkey MCP Gateway: A Step-by-Step Guide

## What We're Building

A production-ready AI agent architecture that:
- Connects an OpenAI agent to an internal database using the Model Context Protocol (MCP).
- Routes all tool calls through Portkey's AI Gateway instead of connecting directly.
- Implements role-based access control (RBAC) so the agent can only access allowed data.
- Logs every single parameter passed to the internal tool.

## Why This Matters

As AI agents become more capable, developers are rushing to connect them to internal databases, APIs, and Jira boards using the Model Context Protocol (MCP). But this rush has created a security nightmare: developers are creating direct, unauthenticated connections between LLMs and sensitive corporate data.

To secure MCP servers for AI agents, you need an intermediary. The Portkey MCP Gateway acts as a secure, observable proxy between your agents and your tools. In this tutorial, we will build a Python agent that fetches data securely through Portkey, ensuring full auditability and access control.

## Prerequisites

- Python 3.9+
- Portkey account (free at [app.portkey.ai](https://app.portkey.ai))
- An active Portkey Virtual Key linked to an MCP server deployment
- OpenAI API key

```bash
pip install portkey-ai openai
# Tested with: portkey-ai==1.x, Python 3.11, openai==1.x
```

## Step 1: Set Up the Portkey Client

First, we initialize the Portkey client. Unlike a direct connection, we will point our agent to Portkey, which handles the routing to both the LLM and the MCP server.

```python
import os
from portkey_ai import Portkey

# Initialize with your Portkey API key
# Get yours free at: https://app.portkey.ai
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),   # ← Portkey auth
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY"),
    # This virtual key maps to your configured MCP deployment in Portkey
    virtual_key="your-mcp-gateway-vkey"
)
```

## Step 2: Empower the Agent with Tools

When routing through Portkey's MCP Gateway, the LLM automatically receives the tool schemas that you defined securely inside the Portkey dashboard. You don't need to hardcode the tool configurations in your client app.

```python
# The agent asks a question that requires an internal database lookup
messages = [
    {"role": "system", "content": "You are a secure data assistant. Use the provided tools to fetch Q3 revenue data."},
    {"role": "user", "content": "What was our Q3 revenue?"}
]

print("Agent is thinking...")
```

## Step 3: Execute the Secure Tool Call

Now we make the request. Portkey intercepts the request, evaluates security guardrails, routes the inference to OpenAI, and securely proxies any resulting tool calls to your MCP server.

```python
try:
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages
    )
    
    # ← This is where Portkey intercepts the request and handles all MCP tool invocations
    
    result = response.choices[0].message.content
    print(f"✅ Secure Agent Response:\n{result}")
    
except Exception as e:
    print(f"❌ Request failed: {e}")
```

## Troubleshooting Common Errors

### `AuthenticationError: 401 Unauthorized`
This usually means your `PORTKEY_API_KEY` environment variable isn't set, or the Virtual Key is invalid. Run `echo $PORTKEY_API_KEY` in your terminal. If empty, [follow the setup guide](https://portkey.ai/docs).

### `ToolExecutionError: Access Denied`
Portkey is actively blocking the tool call. Check the RBAC settings in your Portkey dashboard for this Virtual Key. You may not have granted this agent permission to execute `read_revenue_data`.

### Latency seems higher than direct API calls
Portkey adds ~20–50ms overhead to evaluate guardrails and proxy the MCP call. For static database queries, enable [semantic caching](https://portkey.ai/docs/product/ai-gateway/cache-simple-and-semantic) in Portkey to serve repeated requests in under 5ms.

## Complete Code

```python
import os
from portkey_ai import Portkey

# 1. Initialize client connected to the MCP Gateway
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY"),
    virtual_key="your-mcp-gateway-vkey"
)

def query_secure_agent(query: str):
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are an internal data assistant."},
                {"role": "user", "content": query}
            ]
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Error: {e}"

# 2. Execute
if __name__ == "__main__":
    answer = query_secure_agent("Fetch the Q3 revenue metrics from the internal db.")
    print(answer)
```

## What's Next

Your agents are now securely connecting to internal data. To scale this production AI architecture:

- **[Add Guardrails](https://portkey.ai/docs/product/guardrails)** — Ensure the MCP server never leaks PII back to the LLM.
- **[View Observability Logs](https://portkey.ai/docs/product/observability)** — Go to the Portkey dashboard to see the exact latency of your internal MCP tool executions.
- **[Set Budgets](https://portkey.ai/docs/product/ai-gateway/universal-api)** — Prevent autonomous agents from entering expensive infinite tool loops.

---

⭐ Star the open-source AI Gateway: [github.com/Portkey-AI/gateway](https://github.com/Portkey-AI/gateway)
