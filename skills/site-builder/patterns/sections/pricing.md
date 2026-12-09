---
id: pricing
kind: section
pillars: [act, trust]
evidence: strong (show prices) / moderate (format)
permits: [three-column-pricing]
---
# Pricing

**Purpose:** let visitors check the price and choose a plan without talking to anyone.

**Use:** in self-serve and hybrid modes. In sales-led mode, use the **compact form**: a starting price or range, or prices for common scenarios, next to `demo-block` [nng-showprice] [nng-scenarios].

**Required content (per plan)**
- Plan name.
- Price and billing period.
- Who it's for, in one line.
- The key features included.
- A CTA.
- All fees and limits.
- If missing: `[[NEEDS: plans + prices + limits]]`.

**Rules**
- **Show the prices.** Hidden prices send B2B buyers to competitors [nng-showprice] [nng-b2btrust].
- 2–4 plans side by side. A static comparison works for ≤ 5 options [nng-comparison]. "Choice overload" is no reason to cut plans; its average effect is about zero [scheibehenne].
- Each plan has a one-line "for whom", and shows what the higher plans add [OPINION] [nng-b2btrust].
- **Recommended plan:** one honest label ("Most popular", only if true), the same card structure, a light emphasis. **No decoy plans**: the decoy effect failed replication [limits-attraction].
- **Monthly/annual toggle:** only when both billing periods exist. Show annual as the amount billed ("$96 billed yearly"). Never present the per-month figure of an annual plan as the headline price. The default period is up to the owner, since there is no evidence either way [OPINION]. The toggle is a real control (radio group) [wcag].
- **Comparison table:** only when plans differ on more than ~5 features. Collapse it under "Compare all features", keep the order consistent, never use colour alone, and keep the header sticky [nng-comparison] [nng-b2btrust].
- **Top "Talk to sales" plan:** shows what's included (SSO, SLA, volume) and a "from $X" price when possible [nng-showprice].
- **Free plan vs trial:** "Free plan" never expires. A "14-day free trial" says what happens at the end [nng-getstarted].
- `guarantee-line` under the cards. `faq` follows.

**Permits:** `three-column-pricing`. Three plan cards are the correct comparison layout when there really are three plans.

**Mobile:** plans stack with the recommended one first or clearly marked. The comparison shows ~2 plans at a time, as tabs [nng-comparison].

**Anti-patterns**
- "Contact us" on every plan.
- Identical cards where only the price differs.
- A badge with glow, scale(1.1) and a gradient border.
- "Rocket / Galaxy" plan names with no audience line.

## Motion (2026-12-08)
- Switching monthly/yearly crossfades the prices in place; nothing jumps. Plan cards lift slightly on hover because they hold a button.
