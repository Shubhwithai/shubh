# Claude Sonnet 4.6 - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Claude Sonnet 4.6 just dropped.

Want to use it in production without rewriting your entire OpenAI integration?

Here's how to route to Anthropic's new baby in exactly 2 lines of code: 🧵

**Tweet 2:**
The problem: When a new model like Sonnet 4.6 launches, teams spend days rewriting their API integrations to test it. 

Meanwhile, Portkey acts as your unified AI Gateway. We process 125M daily requests across 250+ models—including Sonnet 4.6 from day one.

**Tweet 3:**
Step 1: Install our SDK and keep your existing code setup. 

[screenshot: code-snippet-1]

By using Portkey, you don't even have to learn the Anthropic SDK.

**Tweet 4:**
Step 2: Tell Portkey to route to Anthropic instead of OpenAI.

[screenshot: code-snippet-2]

Just change the `provider` and the `model`. That's literally it.

**Tweet 5:**
What you get instantly:
→ Access to Claude Sonnet 4.6
→ Full Request Logs & Telemetry
→ Guardrails & Semantic Caching
→ Retries & Timeouts

Portkey recently raised a $15M Series A to make this the standard for all production AI.

**Tweet 6 (CTA):**
Ready to try Claude Sonnet 4.6 without the migration headache?

Full cookbook here: [docs link]

⭐ Star our Gateway on GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for more production AI tips.

---

## Code Snippets for Screenshots

### code-snippet-1
```bash
pip install -qU portkey-ai
```

### code-snippet-2
```python
from portkey_ai import Portkey

client = Portkey(
    api_key="pk-***",             
    provider="anthropic",         
    Authorization="sk-ant-***"    
)

response = client.chat.completions.create(
    model="claude-sonnet-4.6",
    messages=[{"role": "user", "content": "Hello!"}]
)
# Hello, Sonnet 4.6! ✨
```

---

## Hashtags
#AIGateway #GenAI

---

## Posting Notes
- **Best times:** 10 AM or 6 PM
- **Visual:** Pair Tweet 1 with a screenshot of the code-snippet-2
- **Follow-up:** Reply to Tweet 1 with the docs link
