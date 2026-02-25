# Gemini 3.1 Pro Preview — Tweet Thread

## Thread

**Tweet 1 (Hook):**
Google just dropped Gemini 3.1 Pro Preview.

It's multimodal, reasoning-heavy, and fast. But how do you actually run it in production without rewriting your apps?

Here's how to integrate it in 2 minutes with Portkey — plus fallbacks and full cost tracking. 🧵

---

**Tweet 2:**
The hardest part of adopting a new model isn't the API — it's the infrastructure around it.

If you switch to Gemini 3.1 Pro today, you need:
→ New logging for multimodal inputs
→ Cost tracking for reasoning tokens
→ Fallbacks in case the preview API is unstable

Portkey handles all three.

---

**Tweet 3:**
Step 1: Route to Gemini 3.1 Pro Preview through Portkey.

You don't need to learn a new SDK. Use the official OpenAI SDK or Portkey SDK. Just change the model name and provider.

Every request is instantly logged in your dashboard.

[screenshot: code-snippet-1]

---

**Tweet 4:**
Step 2: Add a fallback for the Preview API.

Preview models can be unpredictable. Protect your production traffic by adding a seamless fallback to Claude Sonnet 4.6 or GPT-4.1.

If Gemini 3.1 errors out, Portkey routes to your fallback in <50ms. Your users never know.

[screenshot: code-snippet-2]

---

**Tweet 5:**
Step 3: Track your reasoning token costs.

Gemini 3.1 Pro uses reasoning tokens that can spike your bill if you aren't watching.

Portkey automatically tags and separates reasoning token costs from standard output tokens in your analytics dashboard.

[screenshot: code-snippet-3]

---

**Tweet 6:**
What you get out of the box with Portkey:

✅ Unified API (call Gemini via OpenAI SDK format)
✅ 100% trace logs (images, system prompts, reasoning tokens)
✅ Cost & latency analytics
✅ Automatic fallbacks & retries

Ship the new model today, not next sprint.

---

**Tweet 7 (CTA):**
Ready to try Gemini 3.1 Pro Preview in production?

Read the full integration guide here:
→ portkey.ai/docs/integrations/llms/gemini

⭐ Star our open-source AI Gateway:
→ github.com/Portkey-AI/gateway

Get your free API key at app.portkey.ai and start building.

---

## Code Snippets for Screenshots

### code-snippet-1 — Basic Routing
```python
import os
from portkey_ai import Portkey

# Route to Gemini 3.1 Pro Preview via Portkey
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="google",
    Authorization=os.getenv("GOOGLE_API_KEY")
)

response = client.chat.completions.create(
    model="gemini-3.1-pro-preview",
    max_tokens=2048,
    messages=[{"role": "user", "content": "Analyze this dataset..."}]
)
print(response.choices[0].message.content)
# Logged at app.portkey.ai — tokens, cost, latency ✨
```

### code-snippet-2 — Fallback to Claude/GPT
```python
import os
from portkey_ai import Portkey

# Preview models can be unstable — add a fallback chain
fallback_config = {
    "strategy": {"mode": "fallback"},
    "targets": [
        {"provider": "google",
         "api_key": os.getenv("GOOGLE_API_KEY"),
         "override_params": {"model": "gemini-3.1-pro-preview"}}, # Primary
        {"provider": "anthropic",
         "api_key": os.getenv("ANTHROPIC_API_KEY"),
         "override_params": {"model": "claude-sonnet-4-5"}}       # Fallback
    ]
}

client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY")
).with_options(config=fallback_config)
# If Gemini 3.1 Preview errors, traffic routes to Claude seamlessly ✨
```

### code-snippet-3 — Observability Tagging
```python
# Track costs specifically for your reasoning/analytics features
client = Portkey(
    api_key=os.getenv("PORTKEY_API_KEY"),
    provider="google",
    Authorization=os.getenv("GOOGLE_API_KEY")
).with_options(
    metadata={
        "_user": "analyst_88",
        "feature": "deep-reasoning-pipeline",
        "environment": "production"
    }
)

# View separated cost breakdowns (Core vs Reasoning tokens)
# in the Portkey dashboard per-user or per-feature.
```

---

## Hashtags

#Gemini #GoogleAI #LLMOps #Portkey #AIGateway #Python #ProductionAI

---

## Posting Notes

- **Best time:** Immediately following the Google model announcement.
- **Angle:** Focus on "Preview models are risky for production → Portkey fallbacks make it safe."
- **Tag:** @GoogleDeepMind or @GoogleWorkspace on Tweet 1 if applicable.
- **Visuals:** Use the generated Dark or Light code cards for the screenshots.
