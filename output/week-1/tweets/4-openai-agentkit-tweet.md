# Run OpenAI AgentKit Through Portkey - Tweet Thread

## Thread

**Tweet 1 (Hook):**
OpenAI AgentKit is incredible for rapid, autonomous development.

But deploying agents to production is a nightmare because they execute hundreds of silent, unmonitored queries beneath the hood. 

Here is how you inject production observability into AgentKit with 2 lines of code: 🧵

**Tweet 2:**
The problem: When an autonomous agent hits an infinite loop or triggers a massive hallucination, standard dashboards give you zero insight into *why*. 

You're left digging through raw JSON console logs to figure out which tool call failed. Every AI engineer knows this pain.

**Tweet 3:**
The fix is routing your AgentKit client right through an AI Gateway.

Portkey natively traces every internal tool call, thought trajectory, and token cost of autonomous agents by replacing the literal `base_url`. 

[screenshot: code-snippet-1]

**Tweet 4:**
Once you route through Portkey, the superpowers unlock.

Want your OpenAI AgentKit to run on Claude Haiku 4.5 instead? Just drop "anthropic" into the Portkey header logic.

[screenshot: code-snippet-2]

Zero changes needed to your overarching autonomous logic!

**Tweet 5:**
We recently raised a $15M Series A and handle 125M daily requests because we realize autonomous multi-agent systems require rigorous guardrails, tracing, and multi-provider fallbacks.

Your agents should be autonomous, not unaccountable.

**Tweet 6 (CTA):**
Ready to upgrade your AgentKit setup?

Full working cookbook: [docs link]

⭐ Star our Gateway on GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for more agentic architecture tips.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import PORTKEY_GATEWAY_URL, createHeaders
from openai import OpenAI

# 1. Override base_url to route through Portkey
client = OpenAI(
    api_key="sk-***",
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key="pk-***", 
        provider="openai"
    )
)

# 2. Inject into AgentKit
agent = AgentKit(client=client)
# Every autonomous loop is now automatically traced! ✨
```

### code-snippet-2
```python
# To switch an OpenAI agent to Anthropic context:
client = OpenAI(
    api_key="sk-ant-***",
    base_url=PORTKEY_GATEWAY_URL,
    default_headers=createHeaders(
        api_key="pk-***", 
        provider="anthropic" # ← That's literally it!
    )
)
```

---

## Hashtags

#AIAgents #AgentKit #AIGateway

---

## Posting Notes

- **Best times:** Wednesday 11 AM EST
- **Visual:** Pair Tweet 1 with a screenshot of the Portkey dashboard tracing a complex agent Run.
- **Follow-up:** Reply to Tweet 1 with the link to our Agents docs section.
