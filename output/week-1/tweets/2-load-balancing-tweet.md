# Load Balancing LLM Requests - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Stop hitting OpenAI rate limits. Every time you throw a 429 error, you're losing money and breaking UX.

There's a better way to distribute traffic: 🧵

**Tweet 2:**
The problem: When your app scales, a single API key isn't enough to handle your throughput. 

You need to distribute LLM requests across multiple API keys, or even multiple regions, to ensure rapid response times and avoid hitting rigid rate limits.

**Tweet 3:**
The solution is an AI Gateway that handles Load Balancing automatically. 

With Portkey, you can map weights to multiple targets. Sending 80% of traffic to Key A and 20% to Key B is as simple as defining a JSON structure.

**Tweet 4:**
[screenshot: code-snippet-1]

By using Portkey's `loadbalance` strategy, you instantly unlock canary testing for new models and massive parallel request scaling—without adjusting your application's logic.

**Tweet 5:**
We help maintain $500K in daily AI spend for over 24,000 organizations. Proper load balancing is mathematically the highest ROI optimization you can make once your app hits serious scale.

It's exactly why we just raised a $15M Series A. Infrastructure matters.

**Tweet 6 (CTA):**
Ready to scale past rate limits forever?

Read the full load balancing docs: https://portkey.ai/docs/product/ai-gateway/load-balancing

⭐ Star the Gateway: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for more LLMOps scale strategies.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

config = {
    "strategy": {"mode": "loadbalance"},
    "targets": [
        {"provider": "openai", "weight": 0.8, "Authorization": "sk-key-primary"},
        {"provider": "openai", "weight": 0.2, "Authorization": "sk-key-backup"}
    ]
}

client = Portkey(api_key="pk-***").with_options(config=config)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Scale me up!"}]
)
# Intelligently distributes 80/20 traffic across keys ✨
```

---

## Hashtags

#LLMOps #AIGateway

---

## Posting Notes

- **Best times:** 11 AM EST
- **Visual:** Pair Tweet 1 with the code snippet
- **Follow-up:** Reply to Tweet 1 with the docs link and "Load balancing is also great for A/B testing prompts! 👇"
