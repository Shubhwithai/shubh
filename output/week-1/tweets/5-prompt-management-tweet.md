# Prompt Management & Versioning - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Hardcoding prompts in your Git repo is a terrible architectural pattern.

Every time a Product Manager wants to tweak "You are a helpful assistant" to "You are a concise assistant," it requires a PR, a code review, and a production deploy.

Stop doing this. 🧵

**Tweet 2:**
The problem: The iteration speed of Prompt Engineering is inherently faster than the SDLC (Software Development Life Cycle).

If generating a new system instruction requires modifying Python files, iterating on model performance grinds to an absolute halt. 

**Tweet 3:**
The solution is decoupling your prompts from your codebase. 

With Portkey's Prompt Registry, you store the prompt structurally on our dashboard and generate a unique PR-ID.

Then, you just execute the ID via our SDK. 

[screenshot: code-snippet-1]

**Tweet 4:**
Since Portkey handles the prompt injection behind the scenes:
→ PMs can tweak text and variables independently on the UI
→ Developers just pass the dynamic variables into the `.create()` block
→ You get complete version histories (V1 to V10) automatically.

**Tweet 5:**
Plus, if Claude 3.5 Sonnet updates its formatting and breaks your V4 prompt, you can instantly rollback to V3 in the dashboard. No hotfixes, no server redeploys.

It's one of the primary features that led to our Gartner Cool Vendor recognition this year.

**Tweet 6 (CTA):**
Ready to pull your prompts out of your codebase?

Full integration cookbook: [docs link]

⭐ Star the open-source Portkey Gateway: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI to learn how to A/B test your prompts next!

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from portkey_ai import Portkey

client = Portkey(api_key="pk-***")

# No system messages hardcoded! No providers defined here!
response = client.prompts.completions.create(
    prompt_id="pr-customer-support-18a7b",
    variables={
        "customer": "Alice", 
        "order_status": "delayed"
    }
)
# Portkey injects the variables and executes securely ✨
```

---

## Hashtags

#PromptEngineering #LLMOps #ProductionAI

---

## Posting Notes

- **Best times:** Friday 10 AM EST
- **Visual:** Pair Tweet 3 with a side-by-side: "Old Way" (huge messy Python string block) vs "New Way" (the clean code snippet).
- **Follow-up:** Reply to Tweet 1 with the link to the docs and "Wait until you see how this enables A/B testing..."
