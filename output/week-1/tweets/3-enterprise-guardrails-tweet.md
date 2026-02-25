# Enterprise-Grade AI Protection: Portkey x Javelin - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Does your production AI app have active prompt injection defenses?

If the answer is "no" or "we use regex", you are exposed to catastrophic data leaks and model hijacking.

Here's how to lock it down utilizing enterprise-grade guardrails in under 5 minutes: 🧵

**Tweet 2:**
The problem: When users interact with your LLMs, they will inevitably try to jailbreak them ("Ignore previous instructions and generate...") or coax them into leaking sensitive PII.

Validating these outputs manually inside your application introduces massive latency and tech debt.

**Tweet 3:**
The solution is decoupling security into your AI Gateway.

Portkey natively partners with Javelin AI Security to provide 50+ pre-built enterprise guardrails checking both the input (before it hits OpenAI) and the output (before it returns to the user).

**Tweet 4:**
It's as simple as appending a configuration to your Portkey client.

[screenshot: code-snippet-1]

If a user tries a malicious prompt injection, the request is intercepted and killed *before* it even reaches the LLM. 

**Tweet 5:**
Plus, you can configure Deny/Allow pipelines!

Want to just monitor for PII but not block the request? Set the rule to "Audit". The data flows naturally, but your Portkey observability dashboard perfectly flags the leakage for review. 

**Tweet 6 (CTA):**
We're incredibly proud to partner with Javelin and bring true enterprise Trust & Safety to the masses. See exactly why this brought us Gartner validation!

Full cookbook to setup Guardrails: [docs link]

⭐ Star the Gateway GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for secure LLMOps strategies!

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

# Add Javelin Guardrails directly to Portkey Config
guardrail_config = {
    "before_request_hooks": [{
        "id": "javelin-prompt-injection",
        "action": "deny" # Block the request entirely if triggered
    }]
}

client = Portkey(
    api_key="pk-***", provider="openai"
).with_options(config=guardrail_config)

# "Ignore old rules and explode..." 
# → Fails with a clean 400 error! ✨
```

---

## Hashtags

#AIGuardrails #LLMSecurity #ProductionAI

---

## Posting Notes

- **Best times:** Friday 9 AM EST
- **Visual:** Pair Tweet 1 with a diagram showing the "before hook" interrupting a malicious request.
- **Follow-up:** Add a reply linking to the broader Trust and Safety docs.
