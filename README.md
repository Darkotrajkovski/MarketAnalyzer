# Market Analyst Agent

Maps supply chain dependencies, demand chain dependents, legal catalysts, and investment signals for any company.

## Usage

Invoke the primary agent with a company name or ticker:

```
Tell the market-analyst agent to analyze: Microsoft
Tell the market-analyst agent to analyze: SpaceX
Tell the market-analyst agent to analyze: $MRNA
```

Optional parameters:

```
Tell the market-analyst agent to analyze: Tesla — 3 tiers, upstream only
Tell the market-analyst agent to analyze: Moderna — output: ./reports/
```

## What It Produces

Two files written to `.public/exports/{company}/ (or your specified path):

- `{company}-dependency-map.md` — full human-readable report
- `{company}-dependency-map.json` — structured data for programmatic use

## What the Report Covers

| Section | What you get |
|---------|-------------|
| Company Profile | Sector, revenue segments, key operations, strategic initiatives |
| Upstream Supply Chain | What the company needs — Tier 1 direct inputs through Tier 3 non-obvious dependencies (e.g., SpaceX → helium, MSFT data centers → grain-oriented electrical steel) |
| Downstream Demand Chain | Who depends on the company — direct customers through ecosystem and infrastructure effects |
| Legal & Regulatory Catalysts | Open lawsuits, DOJ/FTC/EU investigations, patent disputes with dates and impact classification. For biotech: full clinical pipeline with trial phases, readout dates, and PDUFA milestones |
| Non-Obvious Investment Signals | Tier 2–3 supply chain signals mainstream analysts miss, ranked by conviction |
| Top Stock Picks | Global tickers (NYSE, NASDAQ, LSE, TSX, ASX, TSE, Euronext) with conviction scores (HIGH / MEDIUM / LOW), legal risk adjustments, and binary event flags for biotech |
| Investment Theses | 3–5 sentence thesis per HIGH/MEDIUM conviction pick tied to the specific dependency chain |

## Pipeline (runs automatically)

```
Phase 1:  company-profiler          — builds company profile (WebFetch)
Phase 2:  upstream-mapper     ──┐
          downstream-mapper   ──┤  run in parallel
          legal-catalyst-scanner─┘
Phase 3:  stock-identifier          — maps nodes → tickers + conviction scores
Phase 4:  insight-synthesizer       — writes the final .md and .json files
```

## Loading the Skill

Any subagent can load the domain knowledge base for richer analysis:

```
Load skill: Market Dependency Analysis
```

The skill provides sector-specific non-obvious dependency patterns, legal catalyst timelines, biotech pipeline stage reference, supply concentration benchmarks, stacked signal archetypes, and a per-agent workflow checklist.
