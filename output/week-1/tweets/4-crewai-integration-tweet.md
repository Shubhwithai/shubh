# Monitor Your CrewAI Agents with Portkey - Tweet Thread

## Thread

**Tweet 1 (Hook):**
Scaling a single LLM is easy. Scaling a multi-agent system like CrewAI?

A total nightmare. 10 agents means 10x the API calls, 10x the rate limits, and zero visibility into which specific agent is burning through your token budget. 

Here is how you fix it: 🧵

**Tweet 2:**
The problem: In CrewAI, agents autonomously converse and call tools in the background.

When a 5-minute task suddenly costs $10, you have no idea if your "Researcher Agent" hallucinated or your "Writer Agent" got caught in a recursive summary loop.

**Tweet 3:**
You need Agent-Level Analytics. 

By running your CrewAI setup through Portkey's AI Gateway, you can tag every single agent with custom metadata.

[screenshot: code-snippet-1]

**Tweet 4:**
With Portkey tracking the background orchestration, you get:
→ Pre-built charts showing cost strictly per agent 
→ Full trace visibility of exactly which agent failed and why
→ Automatic fallbacks so a single model failure doesn't crash the whole crew

**Tweet 5:**
To manage complex agentic systems securely, infrastructure must keep up. Teams currently orchestrate over 500B tokens through Portkey precisely because monitoring CrewAI direct-to-OpenAI is wildly unsafe for massive scale.

Treat your agents like production microservices.

**Tweet 6 (CTA):**
Ready to get granular insight into your Crews?

Full CrewAI Integration docs here: [docs link]

⭐ Star the Gateway GitHub: https://github.com/Portkey-AI/gateway

Follow @PortkeyAI for insights on scaling agent networks.

---

## Code Snippets for Screenshots

### code-snippet-1
```python
from crewai import Agent, Task, Crew
from portkey_ai import Portkey, createHeaders
import os

# Create an LLM client specifically for the Researcher
researcher_llm = ChatOpenAI(
    base_url="https://api.portkey.ai/v1",
    api_key="sk-***",
    default_headers=createHeaders(
        api_key="pk-***", provider="openai",
        metadata={"agent_name": "Senior Researcher"} # ← Trace this specifically
    )
)

researcher = Agent(
    role='Senior Researcher',
    llm=researcher_llm
)
# Costs and errors now mapped directly to the "Senior Researcher"! ✨
```

---

## Hashtags

#CrewAI #AIAgents #LLMOps

---

## Posting Notes

- **Best times:** Thursday 10 AM EST
- **Visual:** Pair Tweet 1 with code snippet 1. 
- **Follow-up:** Add a reply linking to the overall Agent integrations.
