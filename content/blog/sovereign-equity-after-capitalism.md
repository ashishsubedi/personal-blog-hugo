---
title: "After Capitalism: Exploring and Simulating a Post-AI Economic System"
date: 2026-12-08T21:15:00+01:00
draft: false
toc: true
description: "An engineer's working notes on why AI might break the wage-labor contract, some hypothetical ideas around a two-layer Sovereign Equity model, and 99 local simulation runs trying to break them."
tags: [economics, ai, simulation, policy, sovereign-equity, solarpunk]
---

> All numbers below come from primary economic sources and 99 local simulation runs.

Greetings! Usually I write here about LLM serving, prompt caching, and systems engineering. This post is a departure into a domain I am very much a beginner in: macroeconomics and political economy.

I am not an economist, and this is not a finished manifesto or a concrete solution. Honestly, nobody has a concrete solution to what a post-AI economy should look like yet. I still have a lot of literature to read, assumptions to verify, and blind spots to uncover. I am writing this down the same way I write down my systems notes: start from a question, read the primary sources, play with a small model to test some rough ideas, try to break them, and share the working draft so people who know more than I do can poke holes in it.

The question I could not stop thinking about is simple: **if AI steadily decouples economic output from human wage labor, what kinds of economic ideas might actually work on the other side?**

---

## 1. The Pattern and the Trilemma of Frustration

If you zoom out far enough, economic systems look less like timeless moral ideologies and more like operating systems written for the dominant factor of production of their era:

- **Agrarian era** (dominant factor: land) → **Feudalism**
- **Industrial era** (dominant factor: physical capital + wage labor) → **Capitalism, Socialism, Communism**
- **Knowledge era** (dominant factor: human capital + software) → **Welfare Capitalism, Nordic Social Democracy**
- **AI & Robotics era** (dominant factor: autonomous intelligence + compute + energy) → **Unwritten**

History also seems to move in a recognizable cycle: a major technological leap creates disruption and conflict, settles into prosperity and comfort, and eventually drifts into institutional complacency and stagnation until the next shock forces a rewrite.

Capitalism is probably not the end of history. Each of the major 20th-century systems systematically alienates a core group of people:

- **Pure capitalism** frustrates low and middle earners through compounding asset disparity (`r > g`).
- **State socialism** frustrates high-agency builders and founders by capping upside and heavily taxing creation.
- **Communism** frustrates nearly everyone by stripping away market price signals (Hayek's Knowledge Problem) and individual liberty.

For the past century, capitalism held together because of one crucial bridge: **wage labor**. Even if you did not own the factory, the factory still needed your hands and your brain. That gave ordinary people bargaining power, income, and a reason to accept the system.

AI threatens to erode that bridge. When intelligence and cognitive labor scale at near-zero marginal cost, an economy can boom in aggregate GDP while median wage growth stalls. You risk getting two failure modes at once: extreme concentration at the top (a compute aristocracy) and fragile consumer demand at the bottom.

No system will ever satisfy 100% of people. The interesting question is whether we can even imagine an operating system that works reasonably well across classes, keeping upside for builders while preventing runaway structural disparity. Exploring those ideas early feels worthwhile because when a systemic tipping point arrives, societies rarely invent clean frameworks mid-crisis. They tend to reach for whatever ideas have already been debated and tested on paper.

---

## 2. Why Even Today's Best Hybrids Might Crack Under AI

Before exploring any new ideas, the obvious counterargument has to be taken seriously: *"Why not just copy Denmark or Norway? And isn't AI mostly augmenting workers rather than replacing them?"*

To keep myself honest, I looked at what primary economic research actually says, including the strongest counter-evidence.

### The Honest Counter-Evidence: Complementarity Is Real

Aggregate AI-driven mass unemployment has **not** happened yet, and task-level studies show genuine augmentation:

- In workplace RCTs, generative AI raised customer-support throughput by **15% overall** and **+30 to 36% for novices** [1].
- In professional writing tasks, ChatGPT cut completion time by **40%** while compressing skill gaps [2].
- The IMF estimates **~40% of global jobs** and **~60% of jobs in advanced economies** are exposed to AI, but roughly **half of those exposed jobs may be complemented** rather than directly replaced [3].

### Why the Structural Risk Still Matters

Even if headline employment stays healthy for years, **labor's share of national income and bargaining power can still erode**:

- **Labor share is already drifting down:** Between 2004 and 2024, global labor income share fell from **53.9% to 52.3%**, a **−1.6 percentage point** drop worth roughly **USD 2.4 trillion** per year [4]. Meanwhile, the top 10% own **76% of global wealth** compared to **2% for the bottom 50%** [5].
- **The reinstatement effect is weakening:** Historically, new job titles replaced automated ones (~60% of 2018 US jobs are in titles created since 1940). However, Autor et al. (*QJE* 2024) found that automation's demand erosion was **more than 2x stronger in 1980 to 2018 than in 1940 to 1980**, while new-task augmentation failed to keep pace [6]. Acemoglu & Restrepo (*JPE* 2020) similarly measured that adding 1 industrial robot per 1,000 workers reduced the employment-to-population ratio by **0.2pp** and wages by **0.42%** [7].
- **Compute bottlenecks are extraordinarily concentrated:** According to BIS (2025) and OECD (2025) data, **Nvidia holds >90% of AI GPUs, TSMC >90% of advanced chip fabrication, ASML >80% of EUV lithography, and the top 3 cloud providers ~74% of global IaaS** [8, 9]. Even in the IMF's baseline AI scenario, capital's share of income rises by **+5.5pp** [3]. Under transformative AI, Growiec, Prettner & Szkróbka (2026) show physical capital becoming the binding bottleneck with capital share approaching 1 [10].

### The Nordic Fiscal Squeeze

This is where even today's best hybrid models could run into a structural wall.

Nordic social democracies worked remarkably well in the 20th century because they paired competitive private markets with high tax-to-GDP ratios (**Denmark 45.2%, Sweden 41.4%, Norway 40.2%** in 2024 vs. **US 25.6%**) [9]. The catch is *where that revenue comes from*. Excluding Norway's sovereign wealth fund, European and Nordic welfare states are heavily **payroll-funded**. Germany's labor tax wedge is **47.9%**, France's is **47.2%** [11], and Sweden's employer social contributions sit at **31.42% of wages**.

In Sweden, wage income has already drifted from **39% to 36% of GNI** (1991 to 2021) and earned income from **60% to 50%** [12]. As Korinek & Stiglitz (2017, 2021) demonstrated theoretically, labor-saving automation shrinks the payroll tax base *at the exact moment* demand for public transfers rises [13]. Taxing human labor harder in an AI economy also creates an awkward incentive: it makes hiring humans more expensive relative to deploying autonomous models.

### What Real-World Precedents Suggest

Three real-world experiments offer useful clues for thinking about alternatives:

1. **Norway's Government Pension Fund Global (GPFG):** Now worth **NOK 22.7 trillion (~USD 2.2 trillion)**, it funds roughly **24% of Norway's fiscal expenditure** via sovereign capital returns rather than payroll taxes [14].
2. **Alaska's Permanent Fund Dividend (PFD):** Audited at **USD 91.9 billion** (2026), it cut poverty by **20 to 40%** with **zero aggregate employment loss** [15]. It also revealed two sharp limits: a flat cash dividend barely moved income inequality (**Gini −0.02**) [16], and after the 2016 *Wielechowski v. State of Alaska* court ruling confirmed the dividend formula was merely statutory, legislators tapped the earnings during budget shortfalls and payouts dropped **~70% from peak** [17].
3. **US Unconditional Cash Trials (OpenResearch ORUS):** Unconditional cash reduced work hours only modestly (**−1.3 hours/week**) while **increasing belief in the intrinsic value of meaningful work (+5.5pp)** [18]. Cash alone, however, produced only short-lived health and biomarker improvements, which suggests that universal healthcare probably cannot just be swapped out for a check.

---

## 3. One Hypothetical Direction: Sovereign Equity (v0.2)

Instead of trying to patch capitalism by endlessly ratcheting up income taxes in the middle (which tends to breed resentment on both sides), one thought experiment I have been iterating on (**Sovereign Equity v0.2**) splits the economy into two separate, legally ring-fenced layers. Again, this is not a finished policy prescription. It is a conceptual sandbox for testing what happens if you combine a few existing ideas:

- **Layer A (The Sovereign Commons):** A constitutionally protected **Citizen's Sovereign Equity Fund (CSEF)** that owns a slice of mature, automated capital and pays every adult citizen a dividend. In theory, citizens participate as *shareholders* rather than welfare recipients.
- **Layer B (The Uncapped Frontier):** Free markets, private property, low taxes on human labor and startups (**15%** in the toy model), and zero tax on AI/scientific R&D. Builders keep most of what they create while selling into a broad, solvent consumer market.

Here are the four core ideas bundled into this thought experiment to see if they can hold up against obvious criticisms:

### 1. Non-Transferable Universal Basic Capital (UBC)

The first idea is giving every adult citizen one **non-transferable** equity share in the CSEF. You could not sell it, borrow against it, or pledge it as collateral. Otherwise, predatory lenders or wealthy buyers would quickly re-concentrate citizen equity (a dynamic shown mathematically by Growiec et al. [10]).

To avoid an Alaska-style political raid, the concept relies on **constitutional ring-fencing** from general government budgets: paying out **3.5% of the fund's 5-year trailing real market value** each year, with changes requiring a two-thirds legislative supermajority plus a national referendum. Equally important in this sketch, **all CSEF equity holdings would be strictly non-voting** and managed by an independent fiduciary board modeled on Norway's NBIM, so the state does not end up running private companies.

### 2. Destination AI Levies and Capped Mature Equity Warrants

Unilateral corporate taxes or domestic compute taxes are easy to dodge by moving servers offshore, and the IMF warns that poorly defined "robot taxes" distort investment [19]. So in this model, the CSEF is funded through two hypothetical channels that are harder to arbitrage:

- **Destination-based AI and automated digital service levy (`6%` baseline):** Applied strictly at final point-of-use consumption, with B2B intermediate inputs and R&D exempt (following Korinek & Lockwood [20]). Servers can sit anywhere on Earth, and if you sell automated services into the domestic market, you pay at point of sale.
- **Mature-scale non-voting equity warrants (`0%` on startups):** Companies below **USD 1 billion** in revenue or market cap pay **0%**, keeping friction off builders and early-stage startups. Above USD 1 billion, mature firms issue **0.5% to 1.0% annually in non-voting shares** to the CSEF, **capped at 10% cumulative ownership** so it does not snowball into permanent dilution.

### 3. The 70/30 Split and Pragmatic On-Grid Solarpunk

If you hand everyone a rising cash dividend in a supply-constrained city, landlords will happily raise rent to absorb it. To explore a way around rent capture and cost-of-living inflation, the model splits the CSEF payout **70/30**:

- **70% Liquid Citizen Dividend:** Paid directly to each citizen's UBC account.
- **30% Cost-Lowering Physical Commons:** Funds **Universal Healthcare** (addressing the OpenResearch health finding) along with **grid-connected community solar, LFP battery storage, and walkable transit**, paired with moderate land-value capture (**1.2%**) and by-right modular housing zoning.

Why "pragmatic on-grid Solarpunk" instead of off-grid communes? Utility-scale solar LCOE has fallen **~90%** and LFP battery costs **~93%** since 2010 [21, 22]. Going completely off-grid throws away grid-scale load balancing and carries roughly a **~33% LCOE cost penalty**. You cannot run EUV lithography fabs or global biotech by village consensus either. The idea here is using Solarpunk as a *cost-lowering local physical layer* backed by a competitive industrial frontier, getting household resilience without the scale blindspot.

### 4. Generational Diffusion Without Lifetime Wealth Taxes

Compounding capital (`r > g`) eventually turns successful founders into permanent dynasties, yet heavy annual wealth taxes punish active builders and can trigger capital flight.

One way to think about that tension is separating lifetime creation from dynastic inheritance: **zero annual wealth tax during a builder's lifetime**, paired with a generous inflation-indexed estate threshold (**USD 30 million**) that passes freely to heirs. Above USD 30 million, **55%** would recycle into the CSEF principal and **Youth Capital Grants**, a one-time, non-consumable seed endowment unlocked at age 20 for education, vocational mastery, first-home equity, or launching a business.

---

## 4. Stress-Testing the Ideas: 99 Simulation Runs

Reading papers and sketching ideas is the easy part. To see whether any of these mechanisms even hold together mathematically, and to find out where they break, I built a 30-year macroeconomic + agent-based Python simulation (`N = 2,000` heterogeneous households) and ran **99 distinct experiments** across four suites:

1. **9 baseline runs:** 3 benchmark regimes × 3 AI shocks.
2. **18 real-world benchmark runs:** 6 empirically calibrated economies × 3 AI shocks.
3. **32 adversarial stress tests:** Capital flight, NIMBY housing elasticity, political raids, and an extreme 90% automation cliff.
4. **40 Pareto frontier sweeps:** Varying equity caps, destination levy rates, and fund draw rates.

### How the Toy Model Works

Aggregate output is governed by a Constant Elasticity of Substitution (CES) production function combining AI/physical capital and human labor:

<div>
$$Y_t = A_t \left(\gamma_t K_t^{\rho} + (1 - \gamma_t) L_t^{\rho}\right)^{1/\rho}$$
</div>

Here, `A` is Total Factor Productivity (which grows faster when top-decile builders face lower labor and startup tax friction), `γ` is the automation/capital weight ramping exogenously from `0.35` to `0.50` (**Mild**), `0.65` (**Severe**), or `0.75` (**Transformative**) over 30 years, and `ρ` gives an elasticity of substitution above 1 so AI can substitute for routine labor.

The 2,000 households are calibrated to US empirical baselines (initial income Gini ~0.42, wealth Gini ~0.75) across three archetypes: **Builders/Founders** (10%), **Skilled/Middle Workforce** (50%), and **Baseline/Service Workforce** (40%, with a high marginal propensity to consume of 0.75 to 0.85). Crucially, realized GDP is constrained by household aggregate demand, so **demand collapse emerges endogenously** if wages fall without a compensating citizen dividend.

*(Caveat: This is a simplified research model, not a central-bank DSGE model. It omits monetary policy, trade balances, and transition unemployment frictions. Treat the results as directional stress-tests, not forecasts or proof that any policy would work in the real world.)*

### Head-to-Head Under a Severe AI Shock (`γ_end = 0.65`)

First, let's compare three stylized regimes over 30 years under a **Severe AI Shock** (`γ_end = 0.65`):

![Sovereign Equity v0.2 vs. Pure Capitalism and Nordic Social Democracy under Severe AI Shock](/images/sovereign-equity-after-capitalism/dashboard_severe_ai.png)

| Metric (Year 30, Severe AI `γ = 0.65`) | Pure Capitalism | Nordic Social Democracy | Sovereign Equity v0.2 |
| :--- | :---: | :---: | :---: |
| **Wealth Gini** *(lower = more equal)* | 0.767 | 0.693 | **0.540** |
| **Income Gini** *(lower = more equal)* | 0.687 | **0.434** | 0.642 |
| **Median Real Income** *(index)* | 2.03 | 1.37 | **3.11** |
| **Top-10% After-Tax Upside** *(index)* | 34.0 | 21.8 | **43.7** |
| **Fiscal Balance** *(% of GDP)* | −10.7% | −35.0% | **−7.1%** |
| **Demand Utilization** *(realized / potential)* | 58.4% | **100.0%** | 71.9% |
| **Cost-of-Living Index** *(baseline = 1.00)* | 1.00 | 2.39 | **1.01** |
| **Realized GDP** *(index)* | 5.83 | 4.95 | **9.12** |

The trade-offs jump right off the chart:

- **Pure Capitalism** generates strong potential capacity, but demand utilization collapses to **58.4%** and Wealth Gini climbs to **0.767**.
- **Nordic Social Democracy** keeps Income Gini lowest (**0.434**) and demand utilization at **100%**, but payroll-tax erosion blows the fiscal deficit to **−35.0% of GDP**, suppresses builder TFP, and pushes the cost-of-living index to **2.39**. That leaves median real income at just **1.37**.
- **Sovereign Equity v0.2** compresses Wealth Gini down to **0.540** (via UBC and generational diffusion), keeps cost-of-living flat (**1.01**), and delivers the highest median real income (**3.11**) *and* the highest top-10% builder upside (**43.7**), since builders keep low taxes while selling into a larger realized economy (**9.12** vs. **5.83**).

Notice, though, that **Income Gini under Sovereign Equity still rises to 0.642**, which is much higher than Nordic's 0.434. I will come back to why that happens in Section 5.

### Benchmarking Against Four Real-World Economies

Stylized regimes are easy to beat. So next, I calibrated four real-world economies from primary OECD, World Bank, IMF, SWFI, and housing-elasticity data [9, 11, 23, 24]: **United States** (mixed capitalism), **EU Continental** (Germany/France average), **Singapore** (sovereign-hybrid), and **China** (state-directed capital). Then I ran all six regimes under the **Transformative AI Shock (`γ_end = 0.75`)**:

![Real-World Regime Benchmark under Transformative AI](/images/sovereign-equity-after-capitalism/real_world_benchmark.png)

| Regime (Year 30, Transformative AI `γ = 0.75`) | Wealth Gini | Income Gini | Median Real Income | Top-10% After-Tax | Fiscal Balance (% GDP) | Demand Util. | Realized GDP | COL Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **US Mixed Capitalism** | 0.734 | 0.544 | 5.76 | 65.2 | −20.2% | 97.5% | 12.18 | 1.12 |
| **EU Continental (DE/FR)** | 0.715 | 0.481 | 2.66 | 44.3 | −35.7% | 100.0% | 8.99 | 2.07 |
| **Singapore Hybrid** | 0.761 | 0.619 | 4.63 | 72.7 | −20.1% | 77.2% | 12.19 | 1.17 |
| **China State Capital\*** | 0.821 | 0.728 | 19.67\* | 632.2\* | −10.3% | 100.0% | 101.68\* | 1.33 |
| **Nordic Social Democracy** | 0.696 | **0.439** | 1.72 | 32.6 | −40.0% | 100.0% | 6.88 | 2.76 |
| **Sovereign Equity v0.2** | **0.540** | 0.696 | 3.86 | 71.1 | **−7.9%** | 69.6% | 13.70 | **1.01** |

**Important methodological callout on the China row (\*):** Do not take China's `101.68` GDP or `19.67` median income at face value! That explosive number is a **known CES model artifact**. China's empirical World Bank gross capital formation rate is **41.1%** of GDP, versus roughly 21 to 23% for the US, EU, and Singapore [23]. In a frictionless CES production function with no diminishing investment efficiency (rising ICOR), debt overhang, or state-enterprise misallocation penalty, compounding 41% of GDP into capital every year produces astronomical mechanical output, while still driving **Wealth Gini to 0.821** (the worst in the table) and **Income Gini to 0.728**. Leaving that artifact visible instead of fudging the parameter is a good reminder of what simple macro models can and cannot tell you.

Across the four non-artifact market economies (US, EU, Singapore, Nordic), the Sovereign Equity toy model achieves the **lowest Wealth Gini (0.540)**, the **strongest fiscal balance (−7.9% vs. −20% to −40%)**, the **highest realized GDP (13.70)**, and the **lowest cost-of-living index (1.01)**, while roughly matching Singapore's top-decile builder upside (71.1 vs. 72.7). However, the US mixed regime's higher deficit-financed transfers (`−20.2%` of GDP) temporarily push its Year-30 median real income higher (`5.76` vs. `3.86`) at the cost of unsustainable debt accumulation and a `0.734` wealth Gini.

---

## 5. Trying to Break Our Own Idea: Stress Tests & Unsolved Trade-Offs

A model is only useful once you find out where it breaks. I ran 32 adversarial stress tests and a 40-point Pareto sweep under the Transformative AI shock (`γ_end = 0.75`) specifically to expose Sovereign Equity v0.2's failure modes.

![Adversarial Stress Tests: Where Sovereign Equity Breaks](/images/sovereign-equity-after-capitalism/adversarial_stress_tests.png)

### Three Real Breaking Points

1. **NIMBY Housing Elasticity (`< 0.30`):**
   If cities refuse to permit modular housing and supply elasticity drops from the design target (`1.30`) into severe NIMBY territory (`0.15` to `0.08`), the cost-of-living index jumps from **1.01 to 1.11–1.22**, wiping out **9% to 17% of median real income** (`3.86` down to `3.52–3.21`). *Takeaway:* A citizen dividend without real housing supply reform leaks straight into landlord rents.
2. **Capital Flight (`> 10%`):**
   At baseline (`1%` flight), realized GDP reaches `13.70` and median real income is `3.86`. If poorly designed rules trigger **10% capital flight**, GDP drops **−17%** (`11.33`) and median real income falls **−15%** (`3.28`). At **20% to 25% flight**, GDP collapses **−33% to −39%** (`9.23–8.34`). *Takeaway:* In this model, keeping startup taxes low and relying on destination-based consumption levies rather than unilateral capital-exit taxes makes a huge difference.
3. **Political Raiding (The Alaska Failure Mode):**
   If legislators break the constitutional ring-fence and cut the draw rate from `3.5%` down to `0.5%`, per-capita UBC dividends collapse by **84%** (`0.244` → `0.039`) and the fiscal deficit actually worsens (`−7.9%` → `−8.7%`) due to lost demand. Worse, if politicians lobby the mature equity cap down from `10%` to `3%`, **Wealth Gini rebounds from 0.540 to 0.614**, CSEF/GDP falls from `1.17` to `0.77`, and realized GDP drops from `13.70` to `12.50`. *Takeaway:* Constitutional protection is doing heavy lifting here, and in the real world that is notoriously hard to pass and defend.

### Two Honest Unsolved Trade-Offs (The Pareto Frontier)

Even when none of those breaking points happen, sweeping 40 parameter combinations (`equity_cap` from 10% to 30%, `tau_dst` from 6% to 12%, and `csef_draw_rate` at 3.5% vs. 5.0%) revealed two structural limits that v0.2 **does not solve**:

![Equity-Incentive Pareto Frontier under Transformative AI](/images/sovereign-equity-after-capitalism/pareto_frontier.png)

1. **Income Gini Still Climbs to `0.66–0.70` (and Equity Caps Saturate Above 20%):**
   Even at the most aggressive corner of the sweep (`tau_dst = 12%`, `draw = 5.0%`), Wealth Gini drops impressively to **0.454** and demand utilization climbs to **83.3%**, **yet Income Gini only budges from `0.696` down to `0.665`**. Why? Because with a `1%/yr` mature-firm warrant rate, cumulative CSEF equity physically **saturates around ~16% over a 30-year horizon**. Raising `equity_cap` from `20%` to `25%` or `30%` produces literally identical results across every metric, because the remaining ~84% of private capital still flows disproportionately to top-decile owners.
2. **A Residual General-Budget Deficit (`−7.9%` at 75% Automation):**
   Even though Sovereign Equity cuts the Transformative-AI fiscal deficit by **80% compared to Nordic Social Democracy** (`−7.9%` vs. `−40.0%`) and **61% compared to the US** (`−7.9%` vs. `−20.2%`), it still runs a **−7.9% general-budget deficit** at `γ = 0.75` (narrowing only to `−5.2%` at `tau_dst = 12%`). Because the CSEF is constitutionally ring-fenced for citizens, the general government (defense, courts, infrastructure) still needs a non-payroll revenue backstop once human wages shrink below a quarter of GDP.

Both of those remain completely open questions, which is a good reminder that even on paper, nobody has a neat, airtight solution to this yet.

---

## 6. Bottom-Up Pressure and Why It Is Worth Exploring Early

If you look at how past economic transitions actually unfolded, elites almost never concede power proactively. Insulation breeds overconfidence, and automation could easily make capital owners *more* overconfident if they believe they no longer need human labor.

My working guess is that any real shift would involve some mix of **bottom-up pressure** (political upheaval, parallel institutions, open-source AI and decentralized energy lowering dependence on incumbents) followed by **top-down codification** of a new social contract.

That is why sketching, simulating, and stress-testing rough ideas *before* a crisis peaks feels worth doing, even as a newcomer to the field. None of this is a concrete answer. It is just a starting point for thinking through the trade-offs.

If you are an economist, policy researcher, or builder who spotted a flaw in the CES calibration, a blind spot in the destination-levy mechanics, or a paper I should read next, I would genuinely love to hear it. This is a living draft, and the whole point of putting it out early is to find out what I got wrong.

---

## References

1. Brynjolfsson, E., Li, D., & Raymond, L. (2025). *Generative AI at Work*. Quarterly Journal of Economics.
2. Noy, S., & Zhang, W. (2023). *Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence*. Science, 381(6654), 187–192.
3. International Monetary Fund (2024). *Gen-AI: Artificial Intelligence and the Future of Work*. IMF Staff Discussion Note SDN/2024/001.
4. International Labour Organization (2024). *World Employment and Social Outlook: September 2024 Update* (Global labor income share, 2004–2024).
5. Chancel, L., Piketty, T., Saez, E., & Zucman, G. (2022). *World Inequality Report 2022*. World Inequality Lab.
6. Autor, D., Chin, C., Salomons, A., & Seegmiller, B. (2024). *New Frontiers: The Origins and Content of New Work, 1940–2018*. Quarterly Journal of Economics, 139(3), 1399–1465.
7. Acemoglu, D., & Restrepo, P. (2020). *Robots and Jobs: Evidence from US Labor Markets*. Journal of Political Economy, 128(6), 2188–2244.
8. Bank for International Settlements (2025). *Artificial Intelligence and the Economy: Implications for Central Banks*. BIS Papers No. 154.
9. OECD (2025). *Revenue Statistics 2025* & *OECD Digital Economy / AI Compute Concentration Analysis*.
10. Growiec, J., Prettner, K., & Szkróbka, B. (2026). *Transformative AI, Physical Capital Bottlenecks, and Universal Basic Capital*.
11. OECD (2025). *Taxing Wages 2025* (Country Notes: United States, Germany, France, Sweden).
12. Hansson, Å. (2025/2026). *Erosion of the Labor Tax Base in High-Tax Welfare States: Evidence from Sweden*.
13. Korinek, A., & Stiglitz, J. E. (2021). *Artificial Intelligence, Globalization, and Strategies for Economic Development*. NBER Working Paper 28453.
14. Norges Bank Investment Management (NBIM) (2026). *Government Pension Fund Global: Market Value and Fiscal Rule Reporting*.
15. Jones, D., & Marinescu, I. (2022; earlier WP 2018). *The Labor Market Impacts of Universal and Permanent Cash Transfers: Evidence from the Alaska Permanent Fund*. American Economic Journal: Economic Policy, 14(2), 315–340.
16. Berman, M. (2024). *Distributional Effects of the Alaska Permanent Fund Dividend*.
17. Alaska Department of Revenue (2026). *Permanent Fund Dividend Historical Summary* & *Wielechowski v. State of Alaska* (Alaska Supreme Court, 2016).
18. Vivalt, E., Rhodes, E., Bartik, A. W., Broockman, D. E., & Miller, S. (2024). *The Employment Effects of a Guaranteed Income: Experimental Evidence from Two U.S. States* (OpenResearch ORUS). NBER Working Paper 32719.
19. International Monetary Fund (2024). *Broadening the Gains from Generative AI: The Role of Fiscal Policies*. IMF Staff Discussion Note SDN/2024/002.
20. Korinek, A., & Lockwood, L. (2026). *Public Finance in the Age of Transformative AI*.
21. International Renewable Energy Agency (IRENA) (2024). *Renewable Power Generation Costs*.
22. Lazard (2024). *Levelized Cost of Energy+ (LCOE+)* & *Levelized Cost of Storage (LCOS)*.
23. World Bank (2024). *World Development Indicators* (`NE.GDI.TOTL.ZS` Gross Capital Formation; `NY.GDP.MKTP.CD`; Poverty & Inequality Platform).
24. Caldera Sánchez, A., & Johansson, Å. (2013). *The Price Responsiveness of Housing Supply in OECD Countries*. Journal of Housing Economics, 22(3), 231–249; and Saiz, A. (2010). *The Geographic Determinants of Housing Supply*. QJE, 125(3), 1253–1296.
