---
title: "After Capitalism: Exploring and Simulating a Post-AI Economic System"
date: 2026-12-08T21:15:00+01:00
lastmod: 2026-12-10T20:45:00+01:00
draft: false
toc: true
description: "An engineer's working notes on why AI might break the wage-labor contract, a hypothetical two-layer Sovereign Equity model, and 99 local simulation runs trying to break it."
image: "/images/sovereign-equity-after-capitalism/og-card.png?v=2"
imageWidth: 2400
imageHeight: 1260
imageAlt: "After Capitalism: Wealth Gini over 30 years under a severe AI shock across Pure Capitalism, Nordic Social Democracy, and Sovereign Equity."
tags: [economics, ai, simulation, policy, sovereign-equity]
---

{{< note >}}
**Update (Dec 10, 2026):** Since this post blew up, I have refined it from the previous iteration to clarify terms, adjust some framing, and fix chart labeling bugs. The underlying simulation and numbers remain the same.
{{< /note >}}

Greetings! Usually I write here about LLM serving, prompt caching, and systems engineering. This post is a departure into a domain where I am very much a beginner: macroeconomics and political economy.

I am not an economist, and nobody has a proven answer to what comes next. I treated this like a systems problem: read the primary literature, run a small simulation, try to break my own ideas, and share the draft so others can poke holes in it. The question is simple: **if AI steadily decouples economic output from human wage labor, what kinds of economic ideas might actually work on the other side?**

**TL;DR:**

- **The bottleneck:** Capitalism stayed stable for a century because owners needed workers, and workers had wages to spend. If autonomous AI scales at near-zero marginal cost, both pure capitalism (concentration plus weak consumer demand) and payroll-funded Nordic welfare states (shrinking wage tax base) run into structural walls.
- **The thought experiment (Sovereign Equity):** Split the economy into a constitutionally protected public equity fund that pays every adult citizen a share of automated capital returns, paired with a low-tax private frontier for builders and startups.
- **The stress test:** Across 99 macroeconomic and agent-based simulations (including calibrations of the US, EU, Singapore, and China), this model sharply cuts wealth inequality and fiscal deficits while keeping builder upside high, yet still breaks under housing blockades, capital flight, or political raiding, and leaves two major problems unsolved.

---

## 1. The Pattern and the Trilemma of Frustration

If you zoom out far enough, economic systems look less like timeless moral ideologies and more like operating systems written for the dominant factor of production of their era:

- **Agrarian era** (dominant factor: land) → **Feudalism**
- **Industrial era** (dominant factor: physical capital + wage labor) → **Capitalism, Socialism, Communism**
- **Knowledge era** (dominant factor: human capital + software) → **Welfare Capitalism, Nordic Social Democracy**
- **AI and Robotics era** (dominant factor: autonomous intelligence + compute + energy) → **Unwritten**

History also tends to move in a recognizable cycle: a major technological leap creates disruption and conflict, settles into prosperity and comfort, and eventually drifts into institutional complacency until the next shock forces a rewrite.

Each of the major 20th-century systems systematically alienates a core group of people:

- **Pure capitalism** frustrates low and middle earners because returns on owned assets compound faster than wages grow, concentrating wealth at the top.
- **State socialism** frustrates high-agency builders and founders by capping upside and heavily taxing creation.
- **Communism** frustrates nearly everyone by stripping away individual liberty and replacing market prices with central planning, which cannot match the distributed real-time information that prices encode.

For the past century, capitalism held together because of one crucial bridge: **wage labor**. Even if you did not own the factory, the factory still needed your hands and your brain. That mutual dependence gave ordinary people bargaining power, regular paychecks, and money to buy what companies produced.

AI threatens to erode that bridge. When intelligence and cognitive work scale at near-zero marginal cost, aggregate GDP can boom while median wages stall. An AI cluster can generate enormous output, but it does not buy groceries, laptops, or rent apartments. Without a new link between production and household purchasing power, you risk getting two failure modes at once: extreme ownership concentration at the top and fragile consumer demand at the bottom.

No system will satisfy everyone. The interesting question is whether we can even sketch an operating system that works reasonably well across classes, preserving strong upside for builders while preventing runaway structural disparity. Exploring rough blueprints early matters because when a tipping point arrives, societies rarely invent clean frameworks mid-crisis. They reach for whatever ideas have already been debated and stress-tested on paper.

---

## 2. Why Even Today's Best Hybrids Might Crack Under AI

Before exploring any new design, the obvious counterargument has to be taken seriously: *"Why not just copy Denmark or Norway? And isn't AI mostly augmenting workers rather than replacing them?"*

To keep myself honest, I looked at what primary economic research actually says, starting with the strongest counter-evidence.

### The Honest Counter-Evidence: Complementarity Is Real

Aggregate AI-driven mass unemployment has **not** happened yet, and task-level studies show genuine augmentation:

- In controlled workplace studies, generative AI raised customer-support throughput by **15% overall** and **30% to 36% for novices**.[^1]
- In professional writing tasks, ChatGPT cut completion time by **40%** while narrowing the gap between weaker and stronger writers.[^2]
- The IMF estimates roughly **40% of global jobs** and **60% of jobs in advanced economies** are exposed to AI, yet about **half of those exposed jobs are likely to be complemented** rather than directly replaced.[^3]

### Why the Structural Risk Still Matters

Even if headline employment stays healthy for years, **labor's share of total national income and bargaining power can still erode**. National income splits between two buckets: **labor share** (wages and salaries) and **capital share** (profits, rents, and returns to owners of machines, software, and IP), which sum to 100%.

- **Labor share is already drifting down:** Between 2004 and 2024, global labor income share fell from **53.9% to 52.3%**, a **1.6 percentage point** drop worth roughly **USD 2.4 trillion** per year.[^4] Meanwhile, the top 10% own **76% of global wealth**, compared to **2% for the bottom 50%**.[^5]
- **New job creation is not keeping pace with automation:** Historically, new job categories offset automated ones (about 60% of 2018 US jobs did not exist in 1940). However, Autor et al. (2024) found that automation's drag on labor demand was **more than 2x stronger from 1980 to 2018 than from 1940 to 1980**, while the creation of new human tasks (what labor economists call the *reinstatement effect*) failed to keep up.[^6] Acemoglu and Restrepo (2020) similarly measured that adding 1 industrial robot per 1,000 workers reduced the employment-to-population ratio by **0.2 percentage points** and local wages by **0.42%**.[^7]
- **Compute bottlenecks are extraordinarily concentrated:** Data from the Bank for International Settlements (2025) and the OECD (2025) show **Nvidia holds >90% of AI GPUs, TSMC >90% of advanced chip fabrication, ASML >80% of EUV lithography machines, and the top 3 cloud providers ~74% of global infrastructure-as-a-service (IaaS)**.[^8] [^9] Even in the IMF's baseline AI scenario, capital's share of income rises by **5.5 percentage points**.[^3] Under transformative AI, Growiec, Prettner, and Szkróbka (2026) show physical compute and capital becoming the binding bottleneck, pushing capital's share of income toward 100% and leaving a vanishing slice for human wages.[^10]

### The Nordic Fiscal Squeeze

This is where even today's best hybrid economies could hit a structural wall.

Nordic social democracies worked remarkably well in the 20th century because they paired competitive private markets with high total tax collection (**Denmark 45.2% of GDP, Sweden 41.4%, Norway 40.2%** in 2024, versus **25.6% in the US**).[^9] The catch is *where that tax revenue comes from*. Excluding Norway's oil-backed sovereign wealth fund, European and Nordic welfare states rely heavily on **payroll and wage taxes**. A standard metric for this is the **labor tax wedge**, meaning the percentage gap between what an employer pays to hire a worker and what the worker actually takes home after income taxes and social contributions. Germany's labor tax wedge is **47.9%**, France's is **47.2%**,[^11] and Sweden's employer social contributions alone sit at **31.42% of wages**.

In Sweden, wage income has already drifted from **39% to 36% of total national income** (1991 to 2021), and total earned income from **60% to 50%** (1993 to 2021).[^12] As Korinek and Stiglitz (2021) demonstrated theoretically, labor-saving automation shrinks the payroll tax base *at the exact moment* demand for public support rises.[^13] Raising payroll taxes to plug the gap makes the problem worse: it makes hiring a human even more expensive relative to deploying an autonomous model.

### What Real-World Precedents Suggest

Before jumping to a hypothetical model, three real-world experiments offer concrete clues (and warning signs). One metric that comes up here and throughout the rest of this post is the **Gini coefficient**, which measures inequality on a scale from `0` (everyone has the exact same amount) to `1` (a single person holds everything). It helps to track two separate versions: **Income Gini** (annual cash flow after taxes and transfers) and **Wealth Gini** (accumulated net worth, like stocks and property).

1. **Norway's Government Pension Fund Global (GPFG):** Worth **NOK 22.7 trillion (~USD 2.2 trillion)**, it funds roughly **24% of Norway's national budget** from sovereign capital returns rather than payroll taxes.[^14]
2. **Alaska's Permanent Fund Dividend (PFD):** Audited at **USD 91.9 billion** (FY 2026), it cut poverty by **20% to 40%**[^16] with **zero aggregate employment loss**.[^15] It also exposed two sharp limits: a flat cash dividend barely moved income inequality (**Income Gini fell by only 0.02**),[^16] and after a 2017 Alaska Supreme Court ruling (*Wielechowski v. State of Alaska*, following a 2016 gubernatorial veto) confirmed the payout formula sat in ordinary state law rather than the state constitution, legislators tapped the earnings during budget shortfalls and payouts dropped **~70% from their peak**.[^17]
3. **US Unconditional Cash Trials (OpenResearch ORUS):** Giving low-income participants USD 1,000/month reduced work hours only modestly (**1.3 fewer hours/week**) while **increasing belief in the intrinsic value of meaningful work (+5.5 percentage points)**.[^18] Cash alone, however, produced only short-lived physical health and biomarker improvements,[^19] suggesting that a cash check is not a clean substitute for universal healthcare.

---

## 3. One Hypothetical Direction: Sovereign Equity

Instead of patching traditional welfare states by endlessly ratcheting up middle-class income taxes (which breeds resentment from both workers and founders), one thought experiment I have been iterating on splits the economy into two legally ring-fenced layers. Again, this is a conceptual sandbox, not a finished policy prescription:

- **Layer A (The Sovereign Commons):** A constitutionally protected **Citizen's Sovereign Equity Fund (CSEF)** that owns a minority slice of mature, automated capital and pays every adult citizen an annual dividend. Citizens participate as *shareholders* in national automation rather than means-tested welfare recipients.
- **Layer B (The Uncapped Frontier):** Competitive private markets, private property, low taxes on human labor and startups (**15%** in the simulation), and zero tax on AI or scientific R&D. Builders keep most of what they create while selling into a broad, solvent consumer market.

Four core mechanisms sit inside this thought experiment, each aimed at a specific objection:

### 1. Non-Transferable Universal Basic Capital (UBC)

Every adult citizen receives one **non-transferable** equity share in the public fund (often called Universal Basic Capital, or UBC). You cannot sell it, borrow against it, or pledge it as collateral. Without that lock, predatory lenders or wealthy buyers would quickly buy up citizen shares during downturns and re-concentrate ownership, a dynamic shown mathematically by Growiec et al.[^10]

To prevent an Alaska-style political raid, the fund is **constitutionally ring-fenced** from the general government budget: it pays out a fixed **3.5% of its 5-year trailing real market value** every year, and changing that rule requires a two-thirds legislative supermajority plus a national referendum. Equally important, **all equity held by the fund is strictly non-voting** and managed passively by an independent fiduciary board modeled on Norway's sovereign fund manager (NBIM), so politicians do not end up sitting on private company boards.

### 2. Destination AI Levies and Capped Mature Equity Warrants

Unilateral corporate taxes or domestic compute taxes are easy to dodge by moving data centers offshore, and the IMF warns that poorly defined "robot taxes" distort productive investment.[^20] So in this model, the fund draws from two channels that are much harder to arbitrage:

- **Destination-based AI and automated digital service levy (`6%` baseline):** Applied strictly at final point-of-use consumption, with business-to-business intermediate inputs and R&D exempt to avoid cascading tax-on-tax down the supply chain (following Korinek and Lockwood[^21]). Servers can sit anywhere on Earth; if you sell automated digital or AI services into the domestic market, the levy applies at point of sale.
- **Mature-scale non-voting equity warrants (`0%` on startups):** Companies below **USD 1 billion** in revenue or market cap pay **0%**, keeping friction off founders and early-stage teams. Above USD 1 billion, mature firms issue **0.5% to 1.0% per year in new non-voting shares** to the public fund, **capped at 10% cumulative ownership**. Because this uses small, predictable share issuance rather than cash taxes, it builds public ownership without draining operating cash flow or snowballing into state takeover.

### 3. Preventing Rent Capture: The 70/30 Split and Lowering the Cost Floor

Handing everyone a rising cash dividend in a supply-constrained city runs straight into an obvious trap: landlords and essential service providers simply raise prices and absorb the extra cash. To keep the dividend from turning into rent inflation, the model splits the fund's payout **70/30**:

- **70% Liquid Citizen Dividend:** Paid directly to every adult citizen's account.
- **30% Cost-Lowering Physical Commons:** Invested directly into lowering the baseline cost of essential living across three bottlenecks:
  1. **Universal Healthcare:** Directly addressing the OpenResearch trial finding that cash transfers alone do not fix healthcare access or long-term health outcomes.
  2. **Elastic Housing Supply:** Pairing a modest **1.2% land-value tax** (taxing unimproved land value to discourage speculative hoarding) with **by-right modular housing zoning**, meaning builders can construct dense, pre-fabricated housing without years of discretionary permitting delays.
  3. **Cheap Distributed Energy and Transit:** Funding walkable transit alongside grid-connected community solar and lithium-iron-phosphate (LFP) battery storage. Since 2010, utility-scale solar generation costs have dropped roughly **90%** and utility-scale battery storage costs roughly **93%**.[^22] [^23] Keeping these local microgrids connected to the main industrial grid preserves large-scale load balancing and avoids the steep capital penalty of fully off-grid battery overbuilding, while pushing household utility bills down over time.

The goal of this 30% layer is straightforward: pair a high-scale industrial and AI frontier with local infrastructure that steadily lowers what it costs an ordinary family to live, so the cash dividend buys real security instead of bidding up rent and utility bills.

### 4. Generational Diffusion Without Lifetime Wealth Taxes

Even with broad public equity, compounding capital returns eventually turn wildly successful founders into permanent dynasties. Yet heavy annual wealth taxes during a founder's lifetime punish active builders, complicate illiquid equity valuation, and trigger capital flight.

One way to navigate that tension is separating lifetime creation from dynastic inheritance: **zero annual wealth tax during a builder's lifetime**, paired with a generous inflation-indexed estate exemption (**USD 30 million**) that passes freely to heirs. Above USD 30 million, **55%** recycles into the public equity fund and **Youth Capital Grants**, a one-time seed endowment unlocked at age 20 strictly for education, vocational mastery, first-home equity, or starting a business. (Handling illiquid private shares at death without forcing fire sales is still a real practical headache, typically requiring multi-year installment schedules or in-kind non-voting share transfers.)

---

## 4. Stress-Testing the Ideas: 99 Simulation Runs

Reading papers and sketching frameworks is the easy part. To test whether any of these pieces hold together mathematically, and to find out where they break, I built a 30-year macroeconomic and agent-based Python simulation (`N = 2,000` heterogeneous households) and ran **99 distinct experiments** across four suites:

1. **9 baseline runs:** 3 stylized regimes across 3 AI shocks.
2. **18 real-world benchmark runs:** 6 empirically calibrated economies across 3 AI shocks.
3. **32 adversarial stress tests:** Capital flight, restrictive housing zoning, political raids, and an extreme 90% automation cliff.
4. **40 parameter sweeps:** Varying equity caps, destination levy rates, and annual fund payout rates to map the trade-off frontier.

### How the Toy Model Works

Aggregate economic output in each year \(t\) is modeled with a standard **Constant Elasticity of Substitution (CES)** production function, introduced by Arrow, Chenery, Minhas, and Solow (1961)[^26] and widely used in automation macroeconomics[^10] [^13] [^27] to combine automated/physical capital (\(K_t\)) and human labor (\(L_t\)):

<div>
$$Y_t = A_t \left(\gamma_t K_t^{\rho} + (1 - \gamma_t) L_t^{\rho}\right)^{1/\rho}$$
</div>

In plain terms:

- \(Y_t\) is potential total economic output in year \(t\).
- \(A_t\) is the innovation and efficiency multiplier (Total Factor Productivity, or TFP). In our toy simulation, it compounds faster when top-decile builders face lower labor and startup tax friction.
- \(K_t\) is physical and AI capital stock; \(L_t\) is aggregate human labor.
- \(\gamma_t\) (gamma) is the automation weight. In our experiments, it ramps smoothly over 30 years from `0.35` today to `0.50` (**Mild**), `0.65` (**Severe**), or `0.75` (**Transformative**).
- \(\rho\) (rho) sets how easily machines substitute for human work via the elasticity of substitution \(\sigma = 1 / (1 - \rho)\). We set \(\rho = 0.45\) (\(\sigma \approx 1.82 > 1\)), reflecting empirical evidence that capital-labor substitutability exceeds 1 when computing and equipment get cheaper[^27] and allowing AI to directly replace routine labor rather than only assisting it.

While the CES equation itself is textbook macroeconomics, the specific parameter ramp and the surrounding 2,000-household agent layer are custom choices for this toy sandbox. The simulated households start at empirical US baselines (initial Income Gini ~0.42, Wealth Gini ~0.75)[^10] split into three groups: **Builders/Founders** (10%), **Skilled/Middle Workforce** (50%), and **Baseline/Service Workforce** (40%, who spend 75% to 85% of every dollar they earn). Crucially, **realized GDP is constrained by actual household spending**, so demand collapse emerges naturally inside the simulation if wages shrink without a compensating dividend.

*(Caveat: This is a simplified research sandbox, not a central-bank macro forecasting model. It omits interest rates, central-bank monetary policy, international trade balances, and short-term job-retraining frictions. Treat these results as directional stress-tests, not real-world forecasts.)*

### Head-to-Head Under a Severe AI Shock (65% Automation Weight)

First, let's compare three stylized regimes over 30 years under a **Severe AI Shock** (automation weight rising from 35% to 65%). To read the index units below: at **Year 1**, potential GDP starts at `1.00`, cost of living starts at `1.00`, median real income starts around `0.41`, and top-10% after-tax income starts around `2.40`. All Year-30 values are directly comparable across regimes.

![Severe AI Shock (65% Automation Weight): 30-Year Simulation](/images/sovereign-equity-after-capitalism/dashboard_severe_ai.png)

| Metric (Year 30, 65% Automation) | Pure Capitalism | Nordic Social Democracy | Sovereign Equity |
| :--- | :---: | :---: | :---: |
| **Wealth Gini** *(0 = equal, 1 = max)* | 0.767 | 0.693 | **0.540** |
| **Income Gini** *(0 = equal, 1 = max)* | 0.687 | **0.434** | 0.642 |
| **Median Real Income** *(index)* | 2.03 | 1.37 | **3.11** |
| **Top-10% After-Tax Upside** *(index)* | 34.0 | 21.8 | **43.7** |
| **Fiscal Balance** *(% of GDP)* | −10.7% | −35.0% | **−7.1%** |
| **Demand Utilization** *(realized / potential)* | 58.4% | **100.0%** | 71.9% |
| **Cost-of-Living Index** *(Year 1 = 1.00)* | 1.00 | 2.39 | **1.01** |
| **Realized GDP** *(index)* | 5.83 | 4.95 | **9.12** |

The trade-offs jump straight off the chart:

- **Pure Capitalism** builds strong productive capacity, yet demand utilization collapses to **58.4%** (over 40% of potential output sits unused because ordinary households lack purchasing power) and Wealth Gini climbs to **0.767**.
- **Nordic Social Democracy** keeps Income Gini lowest (**0.434**) and demand utilization at **100%**, but payroll-tax erosion pushes the fiscal deficit to **−35.0% of GDP**, slows builder productivity growth, and drives the cost-of-living index to **2.39**. That leaves median real income at just **1.37** (less than half of Sovereign Equity's `3.11`).
- **Sovereign Equity** compresses Wealth Gini down to **0.540** (via universal public equity and estate diffusion), holds cost of living nearly flat (**1.01**), and delivers both the highest median real income (**3.11**) *and* the highest top-10% builder upside (**43.7**), because founders keep low taxes while selling into a much larger realized economy (**9.12** vs. **5.83**).

Notice one glaring caveat, though: **Income Gini under Sovereign Equity still climbs to 0.642**, far higher than Nordic's 0.434. I will unpack why that happens in Section 5.

### Benchmarking Against Four Real-World Economies

Stylized textbook regimes are easy to beat. Next, I calibrated four real-world economies using primary OECD, World Bank, IMF, Sovereign Wealth Fund Institute (SWFI), and empirical housing-supply data:[^9] [^11] [^24] [^25] **United States** (mixed capitalism), **EU Continental** (Germany/France average), **Singapore** (sovereign-hybrid), and **China** (state-directed capital). Then I ran all six regimes under the **Transformative AI Shock (75% automation weight)**:

![Real-World Regime Benchmark: Year 30 Under Transformative AI](/images/sovereign-equity-after-capitalism/real_world_benchmark.png)

*Year-30 outcomes under Transformative AI (75% automation weight):*

| Regime | Wealth Gini | Income Gini | Median Income | Top-10% Upside | Fiscal Balance | Realized GDP | Cost of Living |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **US Mixed Capitalism** | 0.734 | 0.544 | 5.76 | 65.2 | −20.2% | 12.18 | 1.12 |
| **EU Continental (DE/FR)** | 0.715 | 0.481 | 2.66 | 44.3 | −35.7% | 8.99 | 2.07 |
| **Singapore Hybrid** | 0.761 | 0.619 | 4.63 | 72.7 | −20.1% | 12.19 | 1.17 |
| **China State Capital\*** | 0.821 | 0.728 | 19.67\* | 632.2\* | −10.3% | 101.68\* | 1.33 |
| **Nordic Social Democracy** | 0.696 | **0.439** | 1.72 | 32.6 | −40.0% | 6.88 | 2.76 |
| **Sovereign Equity** | **0.540** | 0.696 | 3.86 | 71.1 | **−7.9%** | 13.70 | **1.01** |

*(Demand utilization at Year 30: US 97.5%, EU 100%, Singapore 77.2%, China 100%, Nordic 100%, Sovereign Equity 69.6%.)*

**Important methodological callout on the China row (\*):** Do not take China's `101.68` GDP or `19.67` median income at face value! That explosive number is a **known artifact of simple CES models**. China's empirical World Bank gross capital investment rate is **41.1%** of GDP (2023; ~40.6% in 2024), versus roughly 21% to 23% for the US, EU, and Singapore.[^24] In a frictionless production function with no diminishing returns on capital investment, no debt overhang, and no state-enterprise misallocation penalty, compounding 41% of GDP into capital every year produces astronomical mechanical output, while still driving **Wealth Gini to 0.821** (the worst in the table) and **Income Gini to 0.728**. Leaving that artifact visible instead of fudging the parameter is a good reminder of what toy macro models can and cannot tell you.

Across the four non-artifact market economies (US, EU, Singapore, Nordic), the Sovereign Equity model achieves the **lowest Wealth Gini (0.540)**, the **strongest fiscal balance (−7.9% vs. −20% to −40%)**, the **highest realized GDP (13.70)**, and the **lowest cost-of-living index (1.01)**, while roughly matching Singapore's top-decile builder upside (71.1 vs. 72.7). However, the US mixed regime's heavier deficit-financed transfers (`−20.2%` of GDP) temporarily push its Year-30 median real income higher (`5.76` vs. `3.86`), at the cost of unsustainable debt accumulation and a `0.734` Wealth Gini.

---

## 5. Trying to Break Our Own Idea: Stress Tests and Unsolved Trade-Offs

A model only gets interesting once you find out where it breaks. I ran 32 adversarial stress tests and a 40-point parameter sweep under the Transformative AI shock (75% automation weight) specifically to expose Sovereign Equity's failure modes.

![Adversarial Stress Tests: Where Sovereign Equity Breaks](/images/sovereign-equity-after-capitalism/adversarial_stress_tests.png)

### Three Real Breaking Points

1. **Restrictive Housing Zoning (Supply Elasticity Below `0.30`):**
   Housing supply elasticity measures how readily new homes get built when prices rise: permissive cities like Tokyo or Austin sit above `1.0`, while supply-locked NIMBY cities like San Francisco sit near `0.1` to `0.2`. If cities block modular housing and elasticity drops from the design target (`1.30`) down to `0.15` or `0.08`, the cost-of-living index jumps from **1.01 to 1.11–1.22**, wiping out **9% to 17% of median real income** (`3.86` down to `3.52–3.21`). *Takeaway:* A citizen dividend without real housing supply reform leaks straight into landlord rents.
2. **Capital Flight (Above `10%`):**
   At baseline (`1%` flight), realized GDP reaches `13.70` and median real income is `3.86`. If poorly structured rules push **10% of automated capital returns offshore**, GDP drops **17%** (`11.33`) and median real income falls **15%** (`3.28`). At **20% to 25% flight**, GDP collapses **33% to 39%** (`9.23–8.34`). *Takeaway:* In this model, keeping startup taxes low and relying on point-of-sale consumption levies rather than unilateral capital-exit taxes makes a huge difference.
3. **Political Raiding (The Alaska Failure Mode):**
   If legislators break the constitutional ring-fence and cut the annual fund payout rate from `3.5%` down to `0.5%`, per-capita citizen dividends collapse by **84%** and the general-budget deficit actually worsens (`−7.9%` to `−8.7%`) because consumer demand shrinks. Worse, if politicians lobby the mature equity cap down from `10%` to `3%`, **Wealth Gini rebounds from 0.540 to 0.614**, the fund's size relative to GDP drops by a third, and realized GDP falls from `13.70` to `12.50`. *Takeaway:* Constitutional protection is doing heavy lifting here, and in real politics that is notoriously hard to pass and defend.

### Two Honest Unsolved Trade-Offs

Even when none of those breaking points occur, sweeping 40 parameter combinations (varying the mature equity cap from 10% to 30%, the destination AI levy from 6% to 12%, and the annual payout rate between 3.5% and 5.0%) exposed two structural limits that this model **does not solve**:

![Transformative AI (Year 30): Equity vs. Builder Upside Frontier](/images/sovereign-equity-after-capitalism/pareto_frontier.png)

1. **Income Gini Still Climbs to `0.66–0.70` (and Equity Caps Saturate Above 20%):**
   Even at the most aggressive corner of the sweep (12% destination levy, 5.0% annual payout), Wealth Gini drops impressively to **0.454** and demand utilization climbs to **83.3%**, **yet Income Gini only budges from `0.696` down to `0.665`**. Look at the heatmap on the left and the tight cluster of 40 dots on the right: raising the equity cap from `20%` to `25%` or `30%` produces literally identical results across every metric. Why? Because with a `1%/yr` mature-firm warrant rate, ongoing new capital formation and exempt sub-USD 1B startups continuously dilute the fund's share, so cumulative public equity physically **saturates around ~16% over a 30-year horizon**. The remaining ~84% of private capital income still flows disproportionately to top-decile owners.
2. **A Residual General-Budget Deficit (`−7.9%` at 75% Automation):**
   Even though Sovereign Equity cuts the Transformative-AI fiscal deficit by **80% compared to Nordic Social Democracy** (`−7.9%` vs. `−40.0%`) and **61% compared to the US** (`−7.9%` vs. `−20.2%`), it still runs a **−7.9% general-budget deficit** at 75% automation (narrowing only to `−5.2%` at a 12% levy). Because the public equity fund is constitutionally ring-fenced for citizens, the general government (defense, courts, core infrastructure) still needs a non-payroll revenue backstop once human wages shrink below a quarter of GDP.

Both of those remain completely open questions, which is a healthy reminder that even on paper, nobody has an airtight design yet.

---

## 6. Bottom-Up Pressure and Why It Is Worth Exploring Early

If you look at how past economic transitions actually unfolded, elites almost never concede power proactively. Insulation breeds overconfidence, and automation could easily make capital owners *more* overconfident if they believe they no longer need human labor.

My working guess is that any real transition would involve some mix of **bottom-up pressure** (political upheaval, parallel institutions, open-source AI and cheaper distributed energy lowering dependence on incumbents) followed by **top-down codification** of a new social contract.

That is why sketching, simulating, and stress-testing rough ideas *before* a crisis peaks feels worth doing, even as a newcomer to the field. None of this is a concrete answer. It is just a starting point for thinking through the trade-offs.

If you are an economist, policy researcher, or builder who spotted a flaw in the CES calibration, a blind spot in the destination-levy mechanics, or a paper I should read next, please drop a note in the comments below. This is a living draft, and the whole point of putting it out early is to find out what I got wrong.

> **Try the Simulation Yourself:** You can experiment with every lever directly in your browser (payout rate, destination AI levy, equity warrant rate and cap, cash/commons split, estate threshold, housing elasticity, and capital flight) in the [**Interactive Sovereign Equity Playground**](https://ashishsubedi.github.io/sovereign-equity-sim/), or inspect and run the full Python simulation suite on [**GitHub**](https://github.com/ashishsubedi/sovereign-equity-sim).

*(Companion essay: if you are interested in the darker flip side of this question, and what happens to a small remittance-dependent economy like Nepal if human labor loses leverage, see [When Humans Become Optional: The Velvet Cage and Nepal's Remittance Trap](/blog/when-humans-become-optional-nepal/).)*

---

[^1]: Brynjolfsson, E., Li, D., & Raymond, L. (2025). *Generative AI at Work*. Quarterly Journal of Economics.
[^2]: Noy, S., & Zhang, W. (2023). *Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence*. Science, 381(6654), 187–192.
[^3]: International Monetary Fund (2024). *Gen-AI: Artificial Intelligence and the Future of Work*. IMF Staff Discussion Note SDN/2024/001.
[^4]: International Labour Organization (2024). *World Employment and Social Outlook: September 2024 Update* (Global labor income share, 2004–2024).
[^5]: Chancel, L., Piketty, T., Saez, E., & Zucman, G. (2022). *World Inequality Report 2022*. World Inequality Lab.
[^6]: Autor, D., Chin, C., Salomons, A., & Seegmiller, B. (2024). *New Frontiers: The Origins and Content of New Work, 1940–2018*. Quarterly Journal of Economics, 139(3), 1399–1465.
[^7]: Acemoglu, D., & Restrepo, P. (2020). *Robots and Jobs: Evidence from US Labor Markets*. Journal of Political Economy, 128(6), 2188–2244.
[^8]: Gambacorta, L., & Shreeti, V. (2025). *The AI Supply Chain*. Bank for International Settlements, BIS Papers No. 154.
[^9]: OECD (2025). *Revenue Statistics 2025*; and OECD (2025). *Competition in Artificial Intelligence Infrastructure* (OECD Roundtables on Competition Policy).
[^10]: Growiec, J., Prettner, K., & Szkróbka, M. (2026). *Redistributive Policies for the Times of Transformative AI*. arXiv:2609.14750 (preprint).
[^11]: OECD (2025). *Taxing Wages 2025* (Country Notes: United States, Germany, France, Sweden); Swedish Tax Agency (*Skatteverket*) statutory employer contribution rate (31.42%).
[^12]: Hansson, Å. (2025). *Digitalization and the Challenges to Finance Public Welfare: The Case of Sweden*. In Å. Hansson & J. Wernberg (Eds.), *Taxation in the Digital Era*, Palgrave Macmillan / Springer.
[^13]: Korinek, A., & Stiglitz, J. E. (2021). *Artificial Intelligence, Globalization, and Strategies for Economic Development*. NBER Working Paper 28453; and Korinek, A., Schindler, M., & Stiglitz, J. E. (2021). *Technological Progress, Artificial Intelligence, and Inclusive Growth*. IMF Working Paper WP/21/166.
[^14]: Norges Bank Investment Management (NBIM) (2025/2026). *Government Pension Fund Global: Annual Report 2025 & Market Value / Fiscal Rule Reporting*.
[^15]: Jones, D., & Marinescu, I. (2022). *The Labor Market Impacts of Universal and Permanent Cash Transfers: Evidence from the Alaska Permanent Fund*. American Economic Journal: Economic Policy, 14(2), 315–340.
[^16]: Berman, M. (2024). *A rising tide that lifts all boats: Long-term effects of the Alaska Permanent Fund Dividend on poverty*. Poverty & Public Policy, 16(2), 126–145.
[^17]: Alaska Permanent Fund Corporation (APFC) & Alaska Department of Revenue (2026). *Permanent Fund Dividend Historical Summary*; and *Wielechowski v. State of Alaska* (Alaska Supreme Court, 2017).
[^18]: Vivalt, E., Rhodes, E., Bartik, A. W., Broockman, D. E., Krause, P. K., & Miller, S. (2024). *The Employment Effects of a Guaranteed Income: Experimental Evidence from Two U.S. States* (OpenResearch ORUS). NBER Working Paper 32719.
[^19]: Miller, S., Rhodes, E., Bartik, A. W., Broockman, D. E., Krause, P. K., & Vivalt, E. (2024). *Does Income Affect Health? Evidence from a Randomized Controlled Trial of a Guaranteed Income* (OpenResearch ORUS). NBER Working Paper 32711.
[^20]: Brollo, F., Dabla-Norris, E., de Mooij, R., Garcia-Macia, D., Hanappi, T., Liu, L., & Nguyen, A. D. M. (2024). *Broadening the Gains from Generative AI: The Role of Fiscal Policies*. IMF Staff Discussion Note SDN/2024/002.
[^21]: Korinek, A., & Lockwood, L. M. (2026). *Public Finance in the Age of AI: A Primer*. NBER Working Paper 34873.
[^22]: International Renewable Energy Agency (IRENA) (2025). *Renewable Power Generation Costs in 2024*.
[^23]: Lazard (2024). *Levelized Cost of Energy+ (LCOE+)*, Version 17.0.
[^24]: World Bank (2024). *World Development Indicators* (`NE.GDI.TOTL.ZS` Gross Capital Formation, 2023–2024; `NY.GDP.MKTP.CD`; Poverty & Inequality Platform).
[^25]: Caldera Sánchez, A., & Johansson, Å. (2013). *The Price Responsiveness of Housing Supply in OECD Countries*. Journal of Housing Economics, 22(3), 231–249; and Saiz, A. (2010). *The Geographic Determinants of Housing Supply*. Quarterly Journal of Economics, 125(3), 1253–1296.
[^26]: Arrow, K. J., Chenery, H. B., Minhas, B. S., & Solow, R. M. (1961). *Capital-Labor Substitution and Economic Efficiency*. The Review of Economics and Statistics, 43(3), 225–250.
[^27]: Karabarbounis, L., & Neiman, B. (2014). *The Global Decline of the Labor Share*. The Quarterly Journal of Economics, 129(1), 61–103.
