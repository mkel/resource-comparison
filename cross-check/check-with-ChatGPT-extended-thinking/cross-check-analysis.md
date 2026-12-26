# Cross-Check Analysis: Claude Code vs ChatGPT Independent Estimates

**Date:** 2026-03-24

**Purpose:** Compare resource-use estimates produced independently by two different AI systems — Claude Code with ChatGPT (the
primary analysis) and a separate ChatGPT conversatino with extended thinking (the cross-check) — to assess whether the results are in the same
ballpark and whether relative activity rankings are consistent.

**Context:** The primary analysis (`analysis.ipynb`) was developed with detailed instructions, explicit source data plan, and
explicit assumptions. The cross-check was given only the scope document and asked to independently find sources and
produce estimates. This difference in methodology is intentional: we wanted an independent perspective, not a
replication.

---

## How to Read This Comparison

The two analyses were not expected to produce identical numbers. They used different sources, different intermediate
assumptions, and different levels of methodological detail. What matters is:

1. **Are the estimates in the same order of magnitude?** If two independent analyses land within 2-3x of each other, the
   estimates are reasonably robust.
2. **Do the relative rankings agree?** Even if absolute numbers differ, consistent ordering (e.g., "beef dominates
   everything, digital activities are small") would suggest both analyses capture the right structure.
3. **Where they diverge, can the reasons be identified?** Explainable differences are less concerning than mysterious
   ones.

---

## Energy Comparison (Wh)

| Activity                 | Primary (central) | Cross-check (central) | Ratio (cross-check / primary) | Agreement |
|--------------------------|------------------:|----------------------:|------------------------------:|:---------:|
| LLM light/medium 1 h     |              14.2 |                  65.8 |                          4.6x | Moderate  |
| LLM flagship/high 1 h    |             220.2 |                 225.2 |                          1.0x | Excellent |
| Image generation 2K      |               4.6 |                   3.5 |                         0.76x | Excellent |
| Video generation 5 s     |             116.3 |                 150.0 |                          1.3x | Excellent |
| Upload 10 images (1 yr)  |               1.5 |                   3.0 |                          2.0x |   Good    |
| Upload video 30 s (1 yr) |              19.7 |                   9.4 |                         0.48x | Moderate  |
| Social feed scroll 1 h   |              47.7 |                  28.5 |                         0.60x |   Good    |
| Gasoline car 5 km        |             3,922 |                 2,800 |                         0.71x |   Good    |
| Electric car 5 km        |             1,955 |                   850 |                         0.43x | Moderate  |
| Netflix movie 2 h        |               278 |                   388 |                          1.4x |   Good    |
| Hamburger beef 100 g     |             1,303 |                 3,198 |                          2.5x | Moderate  |
| Hamburger veggie 100 g   |               803 |                 1,895 |                          2.4x | Moderate  |
| Coffee 1 L black         |             1,163 |                   730 |                         0.63x |   Good    |
| PS5 gaming 2 h           |               468 |                   484 |                          1.0x | Excellent |

### Energy: Key Observations

**Strong agreement (within 1.5x):** LLM flagship, image generation, video generation, and PS5 gaming. These four
activities use well-anchored benchmarks (Jegham 2025 for LLMs, IEA for generation, console power specs for gaming), so
convergence is expected.

**Good agreement (within 2x):** Upload 10 images, social feed, gasoline car, Netflix, and coffee. Differences here are
explainable by different assumptions about network energy intensity, device power, or supply-chain scope.

**Moderate agreement (2-5x):** LLM light, electric car, and both hamburgers. The reasons differ by activity:

- **LLM light (4.6x higher in cross-check):** The primary analysis uses Jegham 2025 v6 nano-class benchmarks (0.207 Wh
  per short prompt), resulting in low per-turn energy. The cross-check appears to have used higher per-query estimates,
  possibly based on older or heavier-weight model proxies. The cross-check's 65.8 Wh is above the primary analysis's
  range (8.6-44.8 Wh), suggesting the cross-check used a somewhat heavier model as its "
  lightweight" proxy.

- **Electric car (2.3x higher in primary):** The primary analysis uses a grid primary energy factor of 2.3x to convert
  wall electricity to primary energy (accounting for generation losses in the fuel mix), yielding ~1,955 Wh. The
  cross-check reports 850 Wh, which is the wall electricity only (~0.85 kWh). This is a methodological difference: the
  primary analysis reports primary energy for the cars and food (but electricity as used for the digital activities), while the cross-check reports delivered
  electrical energy. Both numbers are correct under their respective conventions.

- **Hamburgers (2.4-2.5x higher in cross-check):** The cross-check used cumulative energy demand (CED) from the Beyond
  Burger LCA, which includes all primary energy across the supply chain. The primary analysis also uses CED-based
  figures but arrives at lower values, likely due to different allocation methods or different source LCA studies. The
  cross-check's beef burger energy (3,198 Wh) and veggie burger energy (1,895 Wh) are within the range reported in the
  literature, as are the primary analysis values.

---

## Freshwater Comparison (L)

| Activity                 | Primary (central) | Cross-check (central) | Ratio (cross-check / primary) | Agreement |
|--------------------------|------------------:|----------------------:|------------------------------:|:---------:|
| LLM light/medium 1 h     |             0.022 |                 0.137 |                          6.2x | Moderate  |
| LLM flagship/high 1 h    |             0.335 |                 0.878 |                          2.6x | Moderate  |
| Image generation 2K      |             0.007 |                 0.016 |                          2.3x | Moderate  |
| Video generation 5 s     |             0.177 |                 0.698 |                          3.9x | Moderate  |
| Upload 10 images (1 yr)  |             0.002 |                 0.004 |                          2.0x |   Good    |
| Upload video 30 s (1 yr) |             0.025 |                 0.012 |                         0.48x | Moderate  |
| Social feed scroll 1 h   |             0.060 |                 0.036 |                         0.60x |   Good    |
| Gasoline car 5 km        |              1.76 |                  0.60 |                         0.34x | Moderate  |
| Electric car 5 km        |              1.07 |                  1.07 |                          1.0x | Excellent |
| Netflix movie 2 h        |              0.35 |                 0.489 |                          1.4x |   Good    |
| Hamburger beef 100 g     |              64.9 |                 209.0 |                          3.2x | See below |
| Hamburger veggie 100 g   |              24.9 |                  29.9 |                          1.2x |   Good*   |
| Coffee 1 L black         |               9.6 |                   9.5 |                          1.0x | Excellent |
| PS5 gaming 2 h           |              0.59 |                  0.61 |                          1.0x | Excellent |

### Freshwater: The Blue Water Problem

The most important methodological difference in this comparison is the treatment of water in food activities. The
primary analysis specification required **blue water only** — that is, irrigation water and industrial process water
drawn from rivers, lakes, or aquifers. It explicitly excludes green water (rainfall absorbed by soil and used by crops)
and grey water (the volume needed to dilute pollutants).

The cross-check acknowledged this issue when questioned. As ChatGPT noted in its response:

> *"The burger water figures were not actually computed from the blue-water assumptions written in your scope. They were
scaled from third-party patty LCAs instead."*

For **beef**, the difference is substantial. The Mekonnen & Hoekstra water footprint for beef breaks down as:

- Green water (rainfall): ~14,414 L/kg (93.5%)
- Blue water (irrigation): ~550 L/kg (3.6%)
- Grey water (dilution): ~451 L/kg (2.9%)
- Total: ~15,415 L/kg

The cross-check's 209 L for a 100 g patty implies a figure around 2,090 L/kg, which is between the blue-only and total
values — suggesting a mixed-method source (likely the Beyond Burger 4.0 ReCiPe water consumption metric, which is not a
clean blue-water figure). The primary analysis's 64.9 L for a 100 g beef patty (649 L/kg) aligns with Mekonnen &
Hoekstra's blue water component (550 L/kg) plus bun and vegetable blue water contributions.

For **veggie hamburger**, the two estimates are surprisingly close (24.9 vs 29.9 L). This is likely coincidental — the
cross-check's source (Beyond Burger 4.0 LCA) happens to report numbers that are closer to blue-water values for
plant-based products, since plant-based agriculture uses proportionally more irrigation (blue water) relative to total
water than beef cattle systems.

For **coffee**, both analyses converge at ~9.5 L. The primary analysis uses the scope file's blue-water assumption for
coffee cultivation; the cross-check used a similar value, though it noted the sourcing is "confused" — the classic
Chapagain/Hoekstra figure of ~140 L per cup is total water, not blue water. Both analyses appear to have arrived at
blue-water-range values by different routes.

### Freshwater: Digital Activities

For electricity-dependent digital activities, the cross-check consistently estimates 2-6x higher freshwater consumption
than the primary analysis. This is driven by a different water intensity factor for electricity. The primary analysis
uses a grid-weighted average of 1.26 L/kWh (central), derived from technology-specific Meldrum 2013 consumption factors
weighted by EIA generation mix, without evaporation from hydropower reservoirs. The cross-check appears to use a higher factor, possibly including cooling water
withdrawal rather than consumption only, or using a different grid mix assumption.

The one exception is the electric car, where both analyses agree exactly at 1.07 L — suggesting the cross-check may have
used a different water calculation method for driving vs. digital activities.

---

## Relative Rankings: Do They Agree?

This is the most important question. Even if absolute values differ, consistent rankings mean both analyses see the same
structure.

### Energy Ranking Comparison

| Rank | Primary Analysis       | Cross-check              |
|-----:|:-----------------------|:-------------------------|
|    1 | Gasoline car (3,922)   | Hamburger beef (3,198)   |
|    2 | Electric car (1,955)   | Gasoline car (2,800)     |
|    3 | Hamburger beef (1,303) | Hamburger veggie (1,895) |
|    4 | Coffee (1,163)         | Electric car (850)       |
|    5 | Hamburger veggie (803) | Coffee (730)             |
|    6 | PS5 gaming (468)       | PS5 gaming (484)         |
|    7 | Netflix movie (278)    | Netflix movie (388)      |
|    8 | LLM flagship (220)     | LLM flagship (225)       |
|    9 | Video gen 5 s (116)    | Video gen 5 s (150)      |
|   10 | Social feed 1 h (48)   | LLM light (66)           |
|   11 | Upload video 30 s (20) | Social feed (29)         |
|   12 | LLM light (14)         | Upload video 30 s (9.4)  |
|   13 | Image gen 2K (4.6)     | Image gen 2K (3.5)       |
|   14 | Upload 10 images (1.5) | Upload 10 images (3.0)   |

**Agreement on structure:** Both analyses identify the same three tiers:

- **Top tier (hundreds to thousands of Wh):** Food, driving, gaming, Netflix, LLM flagship — both analyses agree these
  are the big items, though the internal ordering differs.
- **Middle tier (tens to low hundreds of Wh):** Video generation, social feed, LLM light, video upload — both analyses
  place these in the same band.
- **Bottom tier (single-digit Wh):** Image generation and image uploads — both agree these are negligible.

**Key ranking differences:** The primary analysis puts the gasoline car at #1 for energy (using primary energy
accounting), while the cross-check puts beef hamburger at #1 (using CED). The electric car ranks #2 in the primary
analysis but #4 in the cross-check, again due to the primary energy factor difference. These are methodological
conventions, not substantive disagreements.

### Water Ranking Comparison

| Rank | Primary Analysis          | Cross-check               |
|-----:|:--------------------------|:--------------------------|
|    1 | Hamburger beef (64.9)     | Hamburger beef (209.0)    |
|    2 | Hamburger veggie (24.9)   | Hamburger veggie (29.9)   |
|    3 | Coffee (9.6)              | Coffee (9.5)              |
|    4 | Gasoline car (1.76)       | Electric car (1.07)       |
|    5 | Electric car (1.07)       | LLM flagship (0.88)       |
|    6 | PS5 gaming (0.59)         | Video gen 5 s (0.70)      |
|    7 | Netflix movie (0.35)      | PS5 gaming (0.61)         |
|    8 | LLM flagship (0.34)       | Gasoline car (0.60)       |
|    9 | Video gen 5 s (0.18)      | Netflix movie (0.49)      |
|   10 | Social feed (0.06)        | LLM light (0.14)          |
|   11 | Upload video 30 s (0.025) | Social feed (0.04)        |
|   12 | LLM light (0.022)         | Image gen 2K (0.016)      |
|   13 | Image gen 2K (0.007)      | Upload video 30 s (0.012) |
|   14 | Upload 10 images (0.002)  | Upload 10 images (0.004)  |

**Strong agreement on the top 3:** Both analyses rank beef hamburger, veggie hamburger, and coffee as the top three
water consumers, in the same order, and far above everything else. This is the most important structural finding and it
holds robustly across both analyses.

**Mid-tier shuffling:** Positions 4-9 shuffle between the two analyses, but all values are in the 0.3-1.8 L range. The
primary analysis places the gasoline car higher (1.76 L vs 0.60 L) because it uses a higher upstream water consumption
factor for fuel refining. This is a genuine source-data difference, not a methodological one.

**Bottom tier:** Both agree that social feed, LLM light, image generation, and upload activities are negligible water
consumers (all under 0.15 L).

---

## Summary of Methodological Differences

| Aspect                              | Primary Analysis                              | Cross-check                           | Impact                                       |
|-------------------------------------|-----------------------------------------------|---------------------------------------|----------------------------------------------|
| **LLM energy source**               | Jegham 2025 v6 per-model benchmarks           | "How Hungry is AI" + GPT proxy        | Large for light model; small for flagship    |
| **Session scaling**                 | Explicit per-turn model with context overhead | Scaled from per-query benchmarks      | Moderate — primary analysis is more granular |
| **Electric car energy**             | Primary energy (wall × 2.3 grid factor)       | Wall electricity only                 | ~2.3x systematic difference                  |
| **Water metric for food**           | Blue water only (spec requirement)            | Mixed (LCA water consumption metrics) | ~3x for beef; small for veggie               |
| **Water intensity for electricity** | 1.26 L/kWh (Meldrum 2013, grid-weighted)      | Higher factor (source unclear)        | 2-6x for digital activities                  |
| **Gasoline water**                  | Wu 2009 (higher refining estimate)            | Literature midpoint (lower)           | ~3x for gasoline car water                   |
| **Food energy**                     | CED from multiple LCA sources                 | CED from Beyond Burger LCA series     | ~2.5x for hamburgers                         |
| **Network energy**                  | 0.010 kWh/GB (WiFi central)                   | UK gov / Europe Economics factors     | Small to moderate                            |

---

## Conclusions

### Where the analyses agree

1. **The overall structure is robust.** Both independent analyses agree that food and driving dominate resource use,
   digital activities are comparatively small, and upload/storage activities are negligible. This ordering is not an
   artifact of any single source or methodology.

2. **Relative magnitudes are consistent.** A beef hamburger uses ~50-100x more energy than a 1-hour light LLM
   session in both analyses. A gasoline car trip uses ~6-8x more energy than the largest digital activity (PS5 gaming).
   These ratios hold regardless of the absolute values chosen.

3. **The biggest uncertainties are in the same places.** Both analyses flag video generation, social feed ad-tech
   overhead, and food supply-chain energy as their weakest estimates. Neither analysis claims precision for these.

4. **AI activities are not the resource monsters they are sometimes portrayed as.** Both analyses find that even a
   flagship reasoning session for an hour is comparable to watching a movie or playing a video game — and far below the
   impact of food or driving.

### Where the analyses diverge and why

5. **Food water is the largest divergence**, driven by the blue-water vs. total-water distinction. This is a
   well-understood methodological difference. The primary analysis's blue-water-only approach is more appropriate for
   assessing pressure on freshwater resources (rivers, aquifers), while total water footprint captures the full
   agricultural water dependency. Neither is "wrong" — they answer different questions.

6. **Electric car energy differs** due to a convention choice (primary energy vs. delivered electricity). The primary
   analysis reports primary energy for the cars and food only, and electricity as used for the digital activities; the
   cross-check reports wall energy for the electric car. Users should be aware of which convention is being used.

7. **LLM light model estimates differ** because the two analyses used different model-class proxies. This highlights
   that "lightweight LLM" is not a precise category — energy per query can vary 5-10x across models marketed as "
   lightweight."

### Overall assessment

The cross-check validates the primary analysis at the level it was designed to test: **the relative scale of resource
use across activity categories is robust and not dependent on any single source or methodology.** The absolute numbers
carry uncertainty (as both analyses acknowledge), but the story they tell is consistent: food production and fossil-fuel
transportation dwarf digital activities in resource intensity, and among digital activities, the range from a simple
image generation to an hour of flagship AI reasoning spans roughly two orders of magnitude.
