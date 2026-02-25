# Gemini 3.1 Pro Preview + Portkey — LinkedIn Posts

## Version 1: Technical & Authoritative (Recommended)

Google just dropped Gemini 3.1 Pro Preview. It's incredibly capable, fast, and reasoning-heavy. 

But adopting preview models in production is risky. They can be unstable, subject to rate limits, and introducing them often requires rewriting application code to support new SDKs and multimodal inputs.

We built Portkey to solve exactly this infra headache. 

If you want to ship Gemini 3.1 Pro to your users today, here's the enterprise-grade playbook:

1️⃣ Zero-Code Integration: Don't rewrite your OpenAI SDK implementation. Just route your base URL through Portkey and specify `provider="google"`. It works instantly.

2️⃣ Protect Against Preview Downtime: The reality of preview APIs is that they sometimes fail. With Portkey, you can implement a 50ms fallback to Claude Sonnet 4.6. If Google's endpoint times out, Claude catches the request. Your end-users never see an error message.

3️⃣ Reason About Reasoning Costs: Gemini 3.1 Pro uses reasoning tokens which can unexpectedly spike your AI bill. Portkey automatically separates standard tokens from reasoning tokens in your analytics dashboard, so you know exactly what the model is thinking—and what it costs.

4️⃣ Multimodal Tracing: Sending images to the model? Every artifact, system prompt, and reasoning step is captured securely in Portkey's logs for debugging and compliance.

Don't wait until next sprint to test frontier models. 

Try Gemini 3.1 Pro Preview with production guardrails today: https://portkey.ai/docs/integrations/llms/gemini

#Gemini #GoogleAI #LLMOps #Portkey #AIGateway #SoftwareEngineering #AI

---

## Version 2: Short & Punchy (For quick engagement)

Gemini 3.1 Pro Preview is live. Want to use it in production without the headache? 

When you route the new model through Portkey's AI Gateway, you get:

🛡️ Automatic Fallbacks: If the preview API is unstable, Portkey instantly falls back to Claude 3.5 Sonnet or GPT-4o. Zero downtime.
📊 Observability: We separate your reasoning token costs from standard tokens, so your finance team doesn't get a surprise at the end of the month.
🔌 Universal Compatibility: Call Gemini using your existing OpenAI SDK. Zero code refactoring required.

Engineers shouldn't spend days building basic LLM infrastructure.

Route your first request in 2 minutes: https://portkey.ai/docs/integrations/llms/gemini

#Gemini #Portkey #LLMOps
