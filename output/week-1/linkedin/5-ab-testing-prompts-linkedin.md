# A/B Testing Prompts in Production - LinkedIn Post

## Post

If you are treating your system prompts like Python strings, you are structurally prohibiting your AI applications from iterating fast enough. 

In modern architectures, prompts are config—not code. 

When your team wants to test if Claude 3.5 Sonnet formats JSON better than GPT-4o, how long does it take?

For most teams, it looks like this:
→ Create a Jira ticket
→ Developer alters the application core
→ Pushes to a staging branch
→ Forces a code review
→ CI/CD executes a production deploy
→ Team waits weeks to analyze the differences manually.

With Portkey's Prompt Registry, we've reduced that friction to zero. Here's how:

1️⃣ Decouple the Payload
→ You never hardcode the prompt natively into your backend. You pass a unique `prompt_id` executing via Portkey's Gateway.

2️⃣ Zero-Code A/B Splits
→ When you want to experiment, you generate "Prompt V2" entirely through Portkey's dashboard. 
→ Set it to receive 20% of traffic, while "Prompt V1" handles 80%.

3️⃣ Evaluate the Outcome Natively
→ Because the Gateway processed the A/B test, you can immediately jump into the Observability dashboard and sort by version.
→ Did Prompt V2 use 15% fewer tokens? Was its latency higher? Did edge-cases fail? 

This exact decoupled strategy is the reason we've attracted over 17,000 GitHub stars and secured our $15M Series A this month. 

Speed is your greatest asset in AI. Stop gatekeeping your prompt engineering behind SDLC friction rings. 

How does your team currently test different prompt variants across providers? Are you still managing a massive spreadsheet? Let me know below! 👇

---

## First Comment

Link: https://portkey.ai/docs/product/prompt-library

Say goodbye to GitHub merge conflicts over prompt wording. Read the full documentation on our Prompt Registry here.

⭐ Open-source gateway: https://github.com/Portkey-AI/gateway

---

## Carousel Slides (if applicable)

Slide 1: "The Prompt Engineering Bottleneck"
Slide 2: "Old Way: Modifying Code + Redeploying" (Visual of messy git tracking)
Slide 3: "New Way: Portkey Prompt Registry" (Visual of dashboard A/B split weights)
Slide 4: "Results: Trace cost and latency grouped by Prompt Version"
Slide 5: "Read the full guide → link in comments"

---

## Posting Notes

Post Friday 11:30 AM EST. Use hashtags #PromptEngineering #LLMOps #ProductionAI #AIInfrastructure.
