# Portkey AI — Essential Code Snippets

## Overview
Quick reference guides for initializing the Portkey SDK, making basic chat completion requests, and streaming responses across Python, JavaScript, and cURL.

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

# Initialize Portkey client
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),   
    provider="openai",                        
    Authorization=os.getenv("OPENAI_API_KEY") 
)

# Make a request through the AI Gateway
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is an AI Gateway?"}
    ]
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

// Initialize Portkey client
const client = new Portkey({
  apiKey: process.env.PORTKEY_API_KEY,     
  provider: "openai",                       
  Authorization: process.env.OPENAI_API_KEY 
});

// Make a request through the AI Gateway
const response = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "What is an AI Gateway?" }
  ]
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
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "What is an AI Gateway?"}
    ]
  }'
```

---

## Notes
- Ensure your `PORTKEY_API_KEY` is securely fetched from environment variables.
- Portkey seamlessly manages 125M daily requests and supports the OpenAPI SDK standard. 
- You can dynamically route configurations just by adding a `config` dictionary to `with_options`.
