# 2025 Gartner Cool Vendor in LLM Observability - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Are you flying blind with your LLM usage in production?

If you can't tell exactly which user generated which cost across your 5 models, you have a massive scalability problem.

Here is the exact framework that earned us the title of 2025 Gartner Cool Vendor: 🧵

**Tweet 2:**
The problem: AI engineers ship features fast, but backend teams have zero visibility. 

When your OpenAI bill spikes by 30% on Tuesday, standard dashboards can't tell you if it was high token usage from an Agent, a recursive loop anomaly, or a sudden burst in new users.

**Tweet 3:**
We built Portkey to solve this core observability vacuum. 

By routing your traffic through our AI Gateway, we capture over 40 distinct telemetry points for every single API call—out of the box. 

We're now processing 500B+ tokens, proving this infrastructure scales effortlessly.

**Tweet 4:**
Step 1: Pass custom metadata onto your OpenAI SDK with one line using Portkey.

[screenshot: code-snippet-1]

Instantly categorize every request by Environment, User ID, Session ID, or Organization ID. Filter everything inside our unified analytics control plane.

**Tweet 5:**
Step 2: Structured Tool-Call Tracking. 

When your autonomous AI agents hit an error, Portkey traces the exact function tool inputs and outputs. Say goodbye to scrolling through raw terminal JSON dumps.

**Tweet 6 (CTA):**
We're incredibly proud that our vision of a unified observability plane was validated by Gartner and our $15M Series A. 

Full cookbook on integrating LLM Observability: [docs link]

⭐ Star the Gateway GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for details on deep tracing.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
client = Portkey(
    api_key="pk-***",
    provider="openai",
    Authorization="sk-***"
)

# Attach explicit telemetry metadata seamlessly
client = client.with_options(
    metadata={
        "_user": "uid_cx918",
        "_organization": "org_acme_corp",
        "environment": "production",
        "feature_flag": "beta_chat_v2"
    }
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}]
)
# Automatically tracked, logged, and filtered! ✨
```

---

## Hashtags

#LLMOps #AIObservability

---

## Posting Notes

- **Best times:** 9 AM EST
- **Visual:** Pair Tweet 1 with a screenshot of the Portkey dashboard showing cost breakdowns
- **Follow-up:** Reply to Tweet 1 with the link to the Gartner announcement
