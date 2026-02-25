# Portkey MCP Gateway Setup — Code Snippets

## Overview
Connect your AI agents to internal Model Context Protocol (MCP) servers securely by routing traffic through the Portkey AI Gateway instead of establishing direct, unmonitored connections.

---

## Python

### Installation
```bash
pip install portkey-ai
```

### Code
```python
import os
from portkey_ai import Portkey

# Connect agents to MCP tools via Portkey Gateway
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="openai",
    Authorization=os.getenv("OPENAI_API_KEY"),
    # This automatically connects to your managed MCP tools
    virtual_key="your-mcp-gateway-vkey" 
)

# Agent calls a tool, Portkey proxies securely
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Fetch Q3 metrics from the internal db"}]
)

print(response.choices[0].message.content)
```

---

## JavaScript / TypeScript

### Installation
```bash
npm install portkey-ai
```

### Code
```javascript
import Portkey from "portkey-ai";

// Connect agents to MCP tools via Portkey Gateway
const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY,
  provider: "openai",
  Authorization: process.env.OPENAI_API_KEY,
  // This automatically connects to your managed MCP tools
  virtualKey: "your-mcp-gateway-vkey"
});

// Agent calls a tool, Portkey proxies securely
const response = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "Fetch Q3 metrics from the internal db" }]
});

console.log(response.choices[0].message.content);
```

---

## cURL (REST API)

```bash
curl https://api.portkey.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "x-portkey-api-key: $PORTKEY_API_KEY" \
  -H "x-portkey-provider: openai" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "x-portkey-virtual-key: your-mcp-gateway-vkey" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Fetch Q3 metrics from the internal db"}
    ]
  }'
```

---

## Notes
- Ensure your internal MCP servers are registered correctly in the Portkey UI to obtain your `virtual_key`.
- Using Portkey automatically logs tool invocations and ensures role-based access control.
