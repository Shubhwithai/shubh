# Portkey AI Gateway: Your First API Call - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Stop hardcoding your LLM integrations to a single provider. 

Every time you do, you're tying your production app to someone else's unreliability.

Here is how you make your AI app provider-agnostic in exactly 2 minutes: 🧵

**Tweet 2:**
The problem: Most teams build their applications using the OpenAI SDK.

When OpenAI has an outage, their app goes down. Switching to Anthropic or Gemini means a complete rewrite.

The fix? An AI Gateway that gives you a unified API.

**Tweet 3:**
Step 1: Swap your OpenAI client for a Portkey client.

[screenshot: code-snippet-1]

Your existing code works beautifully. The exact same API surface, but with superpowers.

**Tweet 4:**
Step 2: Start routing everywhere.

Need to use Claude instead? Just change the `provider` and `Authorization` keys. 

[screenshot: code-snippet-2]

Zero code changes below the client initialization.

**Tweet 5:**
What you get for free:
→ Access to 250+ LLMs
→ OpenTelemetry-compatible tracing
→ Automatic retries and circuit breakers
→ Full prompt management

We recently raised $15M to become the industry-standard unified control plane.

**Tweet 6 (CTA):**
Ready to modernize your AI infrastructure?

Full cookbook here: [link]

⭐ Star our open-source Gateway: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for more production AI best practices.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

client = Portkey(
    api_key="pk-***",
    provider="openai",
    Authorization="sk-***"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)
# Built for absolute multi-provider simplicity ✨
```

### code-snippet-2
```python
# Switch to Anthropic with zero friction
client = Portkey(
    api_key="pk-***",
    provider="anthropic",
    Authorization="sk-ant-***"
)

response = client.chat.completions.create(
    model="claude-3-5-sonnet-latest",
    messages=[{"role": "user", "content": "Hello!"}]
)
# Automatically routes to Anthropic! ✨
```

---

## Hashtags

#AIGateway #Python

---

## Posting Notes

- **Best times:** 9 AM or 1 PM EST
- **Visual:** Pair Tweet 1 with screenshot of code-snippet-1
- **Follow-up:** Reply to Tweet 1 with the cookbook link after posting
