# AI Gateway Fallbacks - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Your AI app just went down because OpenAI had an outage.

Meanwhile, apps using an AI Gateway stayed up with zero downtime.

Here's how to make your LLM stack bulletproof with 2 lines of code: 🧵

**Tweet 2:**
The problem: most AI teams hardcode a single LLM provider like OpenAI or Anthropic.

When that provider goes down, hits rate limits, or spikes in latency, your entire application goes down.

The fix? An AI Gateway that auto-routes to backup providers.

**Tweet 3:**
Step 1: Swap your standard client for a gateway client.

Portkey acts as your unified interface. We process 125M daily requests for enterprises, guaranteeing stability.

[screenshot: code-snippet-1]

Your existing code works unchanged below the initialization.

**Tweet 4:**
Step 2: Add a fallback config.

[screenshot: code-snippet-2]

Now if GPT-4 fails → auto-switches to Claude Sonnet. 
If Claude fails → auto-switches to Gemini.
Zero code changes. Zero downtime.

**Tweet 5:**
What you get for free out of the box:
→ Automatic retries (up to 5x)
→ Load balancing across providers
→ Real-time cost tracking and Observability
→ 50+ enterprise guardrails

We just raised a $15M Series A to make this the gold standard in production AI.

**Tweet 6 (CTA):**
Full cookbook with working code: [docs link]

⭐ Star our open-source gateway on GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for more production AI infrastructure tips.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

# Drop-in SDK replacement
client = Portkey(
    api_key="pk-***"
)
```

### code-snippet-2
```python
config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "openai",
         "override_params": {"model": "gpt-4o"},
         "Authorization": "sk-***"},
        {"provider": "anthropic",
         "override_params": {"model": "claude-3-5-sonnet-latest"},
         "Authorization": "sk-ant-***"}
    ]
}

client = client.with_options(config=config)
# If OpenAI hits a 429 → auto-switches to Claude ✨
```

---

## Hashtags

#AIGateway #Reliability

---

## Posting Notes

- **Best times:** 10 AM or 1 PM EST
- **Visual:** Pair Tweet 1 with a short demo video of fallbacks or the config screenshot.
- **Follow-up:** Reply to Tweet 1 with the link to the full fallback docs.
