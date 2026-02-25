# 🚀 Portkey AI — DevRel Content Engine

> An AI-powered content generation engine for **Portkey AI** DevRel — type any topic and instantly get cookbooks, tweets, LinkedIn posts, technical blogs, code snippets, coding tutorials, and programming guides.

## 🎯 What This Is

This is a **topic-driven content engine** that works inside any AI coding assistant. Give it a topic — a model release, a feature, an agent framework, a provider — and it generates all **7 content formats** simultaneously, in Portkey's voice, with accurate SDK code.

### The DevRel Value Proposition

| Problem | Solution |
|---------|----------|
| Content creation is slow and inconsistent | Type any topic → all 7 formats generated instantly |
| Code examples get outdated | Templates enforce latest `portkey_ai` SDK patterns |
| Multi-platform posting is tedious | One topic → cookbook + tweet + LinkedIn + blog simultaneously |
| Brand voice varies across authors | Centralized voice guidelines ensure consistency |
| New model/feature needs day-one content | Topic-driven workflow enables same-day launch content |

---

## 🚀 Quick Start

Open this project in **Antigravity**, **Claude Code**, or **Claude Desktop** and type:

```text
Read DEVRAL_SKILL.md and generate all content for: "Claude Sonnet 4.6 Model Release"
```

That's it. The engine creates `output/claude-sonnet-4-6-model-release/` and generates all 7 content types inside it.

---

## 📁 Project Structure

```
Portkey-Devral-Agent/
├── DEVRAL_SKILL.md          # 🧠 The agent skill (brain of the engine)
├── PROMPT_EXAMPLES.md       # 📝 Ready-made demo prompts
├── README.md                # This file
├── config/
│   └── settings.md          # Brand info, defaults, env vars
├── templates/
│   ├── cookbook-template.md
│   ├── tweet-thread-template.md
│   ├── linkedin-post-template.md
│   ├── technical-blog-template.md
│   ├── code-snippet-template.md
│   ├── coding-blog-template.md
│   ├── programming-guide-template.md
│   └── snippet-image-template.html
└── output/
    ├── {topic-slug}/        # Auto-created per topic
    │   ├── cookbooks/
    │   ├── tweets/
    │   ├── linkedin/
    │   ├── blogs/
    │   ├── snippets/
    │   ├── guides/
    │   └── content.csv
    └── samples/             # Reference outputs
```

---

## 🛠 Content Types Generated

| # | Type | Format | Platform |
|---|------|--------|----------|
| 1 | **Cookbooks** | `.ipynb` | GitHub, Docs |
| 2 | **Tweet Threads** | `.md` | X/Twitter |
| 3 | **LinkedIn Posts** | `.md` | LinkedIn |
| 4 | **Technical Blogs** | `.md` | Blog, Dev.to, Medium |
| 5 | **Code Snippets** | `.md` + `.html` | Docs, GitHub, Social |
| 6 | **Coding Blogs** | `.md` | Blog, Dev.to |
| 7 | **Programming Guides** | `.md` | Docs |

---

## 📊 Content Buckets

| Bucket | Focus Area |
|--------|-----------|
| AI Gateway & Routing | Fallbacks, retries, load balancing, configs |
| Observability & Analytics | Logs, traces, dashboards, cost tracking |
| Guardrails & Security | Input/output validation, PII redaction |
| Agent Integrations | OpenAI Agents, CrewAI, LangChain, Agno |
| Advanced Patterns | Caching, MCP Gateway, conditional routing |
| Getting Started | SDK setup, first API call, quickstart |

---

## 🎬 CEO Demo: Example Prompts

### New Model Releases
```text
 generate all content for: "Claude Sonnet 4.6 Model Release"
```
```text
 generate all content for: "GPT-5 Launch — First Look with Portkey"
```
```text
 generate all content for: "Gemini 3 Flash Ultra — Speed & Cost Benchmark"
```

### Agent Framework Integrations
```text
 generate all content for: "CrewAI Multi-Agent with Portkey Observability"
```
```text
 generate all content for: "OpenAI Agents SDK with Portkey Gateway"
```

### Portkey Feature Deep-Dives
```text
 generate all content for: "Portkey MCP Gateway — Centralized MCP Server Management"
```
```text
 generate all content for: "Enterprise Guardrails with Javelin AI Security"
```
```text
 generate all content for: "Semantic Caching — Save 40% on LLM Costs"
```

### Provider Comparisons
```text
 generate all content for: "GPT-4o vs Claude Sonnet vs Gemini Flash — Cost & Speed Comparison"
```

> See `PROMPT_EXAMPLES.md` for the full list of demo-ready prompts.

---

## 🔧 How It Works

```
User types: "Claude Sonnet 4.6 Model Release"
            ↓
Agent parses topic → extracts: model, provider, event type
            ↓
Agent maps to Portkey features → fallbacks, routing, getting started
            ↓
Creates: output/claude-sonnet-4-6-model-release/
            ↓
Generates ALL 7 content types + tracks in content.csv
```

---

## 🔑 Key Features

- **Topic-driven**: Any prompt → instant content generation
- **7 content formats** from a single topic
- **Portkey SDK-accurate** code in every example  
- **Multi-language** snippets (Python, JavaScript, cURL)
- **Platform-optimized** (character limits, hashtags, carousels)
- **Brand-consistent** voice across all content
- **Production-focused** messaging (reliability, observability, scale)
- **250+ LLM providers** reference built-in

---

## 📚 Resources

- [Portkey AI Docs](https://portkey.ai/docs/)
- [AI Gateway (GitHub)](https://github.com/Portkey-AI/gateway)
- [Portkey Blog](https://portkey.ai/blog)
- [@PortkeyAI on X](https://x.com/PortkeyAI)
- [Portkey on LinkedIn](https://www.linkedin.com/company/portkey-ai/)

---

*Built with ❤️ to scale Portkey AI's developer community*
