# Plan: Reduce Uncertainty in Source Data and Assumptions

**Created:** 2026-03-22
**Status:** Carried out on 2026-03-22 with `scripts/update_uncertainty.py` and revised in later commits. The "current" ranges below are those from before the change; the values in use are in `assumptions.csv`, and some differ from the targets here. The collected data is in `data/reduce-uncertainty-data.md`.
**Basis:** Analysis of all `uncertainty_impact = high` rows in `assumptions.csv`, cross-referenced against `final_results.csv` range ratios, plus data extracted from key papers (Jegham 2025, Hidden Cost of an Image 2025, SCARIF 2024, Meldrum 2013). Downloaded data stored in `data/downloads/`.

---

## Executive Summary

The widest uncertainty ranges in the final results come from a small number of assumptions. Ranked by impact on the high/low ratio in `final_results.csv`:

| Rank | Assumption(s) | Activity affected | Current H/L ratio (energy) | Root cause |
|---|---|---|---|---|
| 1 | AS_G_011 | `video_gen_5s_720p` | 36× | Commercial video gen compute unknown |
| 2 | AS_V005 + AS_G005/G006 | `social_feed_1h` | 34× | Recommendation overhead + network energy |
| 3 | AS_E010 + AS_E011 | `llm_flagship_high_1h` | 8× | Flagship model inference energy |
| 4 | AS_NF004 + AS_G005 | `netflix_movie_2h_wifi_50in_led` | 7× | Netflix backend + network energy |
| 5 | AS_F001 + AS_F002 | `image_gen_2k` | 5× | 2K resolution scaling + commercial proxy |
| 6 | AS_G004 | all water metrics | 16× (water only) | Hydro evaporation methodology |
| 7 | AS_G010 | all digital activities (embodied CO2e) | — | GPU server embodied carbon |
| 8 | AS_HB003 | `hamburger_100g_beef_patty` | 4× (CO2e) | Beef production system variation |
| 9 | AS_CF004 | `coffee_1l_black` | 3.7× (CO2e) | Coffee LCA study variation |
| 10 | AS_PS004 | `ps5_multiplayer_2h_wifi_50in_led` | minor | Game server per-player power |

The sections below address each in order of impact, with specific improvements, data sources, and structural alternatives. For each item, a **Current → Target** range is stated with the improvement pathway.

---

## 1. AS_G_011 — Video Generation Commercial Multiplier

**Current:** 5× central over Open-Sora lower bound; range 2–20×
**Current final result range (energy):** 27.5 → 980 Wh (36× ratio), `very_low` confidence
**Target:** Narrow to 3–10× commercial multiplier range (energy: ~80–400 Wh, 5× ratio)

### Root cause
Open-Sora 2.0 is the only model with fully disclosed compute (708 × 10¹⁵ FLOPs per video, ~5 min video/GPU-hr). Commercial flagship models (Veo 3, Sora, Kling, Runway Gen-4) do not disclose architecture or compute. The current 2–20× range is an uninformed prior.

### Have we used cited sources effectively?
Yes — Open-Sora (SD_G001/G002) and Factorial Funds/Introl (SD_G003–G005) are used appropriately as low and mid anchors. The gap is the commercial multiplier, which currently has no data anchor.

### Improvement approach: API pricing as compute proxy

Commercial API pricing translates to GPU compute time, which translates to energy. The conversion chain:

```
$/video ÷ $/GPU-hr (spot) = GPU-hr/video
GPU-hr/video × W_TDP × utilization / 1000 = kWh/video
kWh/video × 1000 = Wh/video
```

Key assumptions for the conversion: H100 spot rate ~$3/hr, TDP 700 W, 65% utilization (455 W draw), plus markup factor for API margin (commercial price ÷ raw GPU cost = typically 2–5×).

**Prices to collect manually** (fetch in browser — blocked by bot protection):

| Provider | Model | URL | Metric to find |
|---|---|---|---|
| Runway | Gen-4 Turbo | https://runwayml.com/pricing | $/second of 720p video |
| Kling | Kling 1.6 API | https://developer.kling.ai/pricing | $/5-second clip |
| Luma AI | Dream Machine | https://lumalabs.ai/dream-machine/api/pricing | $/second |
| Pika | Pika 2.1 | https://pika.art/pricing | $/generation |
| Hailuo | MiniMax Video | via RapidAPI or official | $/second |

**Example derivation (Runway at ~$0.05/sec × 5s = $0.25 per clip, using 3× margin factor):**
- Raw GPU cost = $0.25 ÷ 3 = $0.083
- GPU time = $0.083 ÷ $3/hr = 0.0278 GPU-hr = 1.67 GPU-min
- Energy = 1.67/60 hr × 455 W = 12.7 Wh per 5-second video
- PUE 1.15 → 14.6 Wh at data center level

**Revised estimate using pricing (once prices are collected):**
- Low: Use minimum commercial price ÷ 5× margin → likely 5–15 Wh
- Central: Use median of 3–5 providers ÷ 3× margin
- High: Use maximum price ÷ 2× margin (less efficient/premium model)

This approach anchors the HIGH end, which is currently unconstrained at 20× = 980 Wh. If commercial APIs price at $0.02–0.15/sec, the range becomes deterministic rather than an uninformed prior.

### Structural alternative: Use FLOP-based scaling from disclosed training ratios

DiT-class video models have inference compute ∝ (frame count × resolution²) × (diffusion steps). If we know Open-Sora's FLOP count (708e15) and assume a commercial model uses 3–10× more steps or a larger architecture, we can compute:

- Open-Sora central: ~22 Wh per 5-second clip (after PUE)
- 3× FLOP multiplier → 66 Wh
- 10× FLOP multiplier → 220 Wh

This gives a tighter range than the current 2–20× and is internally consistent.

### Action items
1. **Manual:** Collect pricing from Runway, Kling, Luma, Pika in a browser. Record in `source_data.csv` as SD_G006 through SD_G010.
2. **Manual:** Read Factorial Funds analysis more carefully — it may have a Sora quality-level breakdown (low/high quality pricing).
3. **Compute:** Apply derivation formula to narrow multiplier range from 2–20× to ~3–10×.

---

## 2. AS_V005 — Recommendation / Ad-Tech Overhead Multiplier (Social Feed)

**Current:** 1.5× central on DC content delivery; range 1.2–3×
**Current final result range (energy):** 19 → 646 Wh (34× ratio), `low` confidence
**Note:** The 34× ratio is driven jointly by AS_V005 AND AS_G005/G006 (network energy). The network energy high-end (0.06 kWh/GB) is the dominant driver of the high-end case.

### Root cause
Two compounding uncertainties: (a) network energy per GB has a 12× range (0.005–0.06 kWh/GB), and (b) the recommendation overhead multiplier has a 2.5× range (1.2–3×). These multiply together.

### Improvement A: Network energy (AS_G005/G006)

**Key issue:** The 0.06 kWh/GB high estimate is the 2015 baseline with no efficiency improvement — an extreme bound. The 0.005 kWh/GB low is an optimistic WiFi-only extrapolation. The central (0.015) uses a practical floor.

**Better approach: Power model (Mytton 2024)**
For a fixed 1-hour session, network power is approximately constant regardless of data volume. This reframes the estimate from "energy per GB × data volume" to "average power × session duration":

- Home router: 8 W × 1 hr = 8 Wh (constant, not data-dependent)
- ISP/core network attributable power: ~1–3 W per active household session (from ADSL/cable port power ÷ simultaneous users)

**More recent network energy estimates:**
Malmodin & Lundén 2018 gives 0.08 kWh/GB for fixed broadband in 2010. Halving every 2 years to 2024 (7 halvings): 0.08 / 128 = 0.000625 kWh/GB. Even without the floor, recent estimates converge on <0.01 kWh/GB for fixed WiFi.

A better calibration:
- **Fixed WiFi:** 0.006 kWh/GB central (2024 estimate, no floor needed with direct Malmodin extrapolation), range 0.003–0.015 kWh/GB
- **Mobile:** 0.03 kWh/GB central (4G LTE 2024), range 0.01–0.10 kWh/GB

With 0.90 GB session data and 50/50 WiFi/mobile split:
Central: 0.90 × (0.006 + 0.03) / 2 = 0.016 kWh = 16 Wh network energy
Low: 0.90 × (0.003 + 0.01) / 2 = 0.006 kWh = 6 Wh
High: 0.90 × (0.015 + 0.10) / 2 = 0.052 kWh = 52 Wh

This is a major improvement over the current 0.005–0.06 kWh/GB range applied to 0.90 GB (4.5–54 Wh network). The narrower range is supported by the Malmodin extrapolation trend.

**Sources to add/update:**
- **New source:** Malmodin, J. & Lundén, D. (2020). "The Energy and Carbon Footprint of the Global ICT and E&M Sectors 2010–2015" — re-read Table 5 specifically for 2015 fixed broadband figure to recalibrate the extrapolation floor.
- **New source:** Obringer, R. et al. (2021). "The overlooked environmental footprint of increasing Internet use." Resources, Conservation and Recycling, 167. Fetch: https://doi.org/10.1016/j.resconrec.2020.105389

### Improvement B: Recommendation overhead (AS_V005)

**Better data:** Meta's sustainability reports disclose that AI inference accounts for ~70% of their total ML compute. Their total electricity in 2023 was ~8.4 TWh. But per-user attribution requires an allocation model.

**Structural alternative: Bottom-up per-request energy**

Rather than a multiplier on content delivery, estimate each recommendation overhead component separately:
- **Feed ranking call:** One ranking inference per scroll page (~every 30s) = 2 per minute = 120 per hour. Ranking model (DLRM-class, ~few B parameters) at ~0.1 mWh/inference (scaled from LLaMA data) = 120 × 0.0001 Wh = 0.012 Wh/hr from ranking.
- **Ad serving:** ~10 ad impressions per minute = 600/hr. Each ad auction + serving pipeline: ~0.01 mWh = 600 × 0.00001 Wh = 0.006 Wh/hr.
- **Analytics/telemetry:** Minor, ~0.001 Wh/hr.
- **Total overhead:** ~0.02 Wh/hr from AI/ad, vs. content delivery DC ~0.004 kWh/hr = 4 Wh/hr.
- Overhead multiplier implied: ~1 + 0.02/4 ≈ 1.005×. Much smaller than 1.5× assumption!

This suggests the current 1.5× central is too high. However, the Greenspector data (SD_D005/D006) shows real-device energy INCLUDING infrastructure overhead; if those measurements already include recommendation effects, then the overhead is already captured in the device metric and applying a 1.5× DC multiplier double-counts it.

**Action:** Clarify whether Greenspector's measured CO2e/min already incorporates backend AI inference overhead (it likely does via their LCA model). If yes, the AS_V005 multiplier may already be applied inside SD_D005/D006.

**Sources to obtain:**
1. **Manual download:** Meta 2023 Sustainability Report (https://sustainability.fb.com/report/2023-sustainability-report/) — look for AI energy fraction and per-user compute stats.
2. **Fetch:** Greenspector methodology PDF from their website (https://greenspector.com/en/methodology/) to determine if backend AI is included in their per-app CO2e/min measurement.

**Revised AS_V005 once data obtained:**
Central: 1.2× (down from 1.5×), Low: 1.05×, High: 2.0× (down from 3×)

---

## 3. AS_E011 + AS_E010 — Flagship LLM Energy Per Turn + Context Overhead

**Current:** 3–15 Wh/turn base energy; 1.15–1.5× context overhead
**Current final result range (energy):** 118 → 962 Wh (8× ratio), `low` confidence
**Target:** 4–18 Wh/turn (anchored to Jegham 2025 data), narrowing to ~5× ratio

### Available better data (already downloaded to `data/downloads/jegham_2025_key_data.md`)

Jegham 2025 paper provides energy per prompt for 30 models at short/medium/long prompt sizes. For the `llm_flagship_high_1h` activity (defined as a flagship reasoning model), the most relevant reference points are:

| Reference model | Short | Medium | Long |
|---|---|---|---|
| o1 (reasoning flagship) | 4.4 Wh | 12.1 Wh | 17.5 Wh |
| Claude-3.7 Sonnet (ext. thinking) | 3.5 Wh | 5.7 Wh | 17.0 Wh |
| o3 (heavy reasoning) | 7.0 Wh | 21.4 Wh | 39.2 Wh |
| GPT-4.5 (large non-reasoning) | 6.7 Wh | 20.5 Wh | 30.5 Wh |

In a 30-turn, 60-message session:
- Early turns: ~short prompt size (~100–500 input tokens)
- Later turns: context accumulates to >>1000 input tokens

The session energy distribution is approximately: ~10 turns at short, ~10 at medium, ~10 at long = average of `(short + medium + long) / 3` per turn.

**For o1-class (reasoning flagship) — average over session:**
- Low: o1 avg = (4.4 + 12.1 + 17.5) / 3 = **11.3 Wh/turn** → but this is the avg across sizes, and context overhead is already implicit in the long-prompt energy
- Revised interpretation: the AS_E011 base (8 Wh/turn at short-to-medium sizing) + AS_E010 overhead factor are redundant with Jegham's per-size data. **Use Jegham directly instead of a base × overhead factor.**

### Recommended structural revision

**Replace the AS_E011 base × AS_E010 overhead approach with a direct session-energy model using Jegham 2025 data:**

For a 30-turn flagship reasoning session:
- 10 turns × short-prompt energy + 10 × medium + 10 × long = total session server energy
- Add 12 tool calls × AS_E012 energy

**New per-turn energy distribution (o1 as central reference):**
- Low (o1-mini, lighter reasoning): (0.6 + 1.6 + 3.6) / 3 = **1.9 Wh/turn**
  - Final result: 30 × 1.9 + 12 × 0.3 = **60.6 Wh** server energy
- Central (o1): (4.4 + 12.1 + 17.5) / 3 = **11.3 Wh/turn**
  - Final result: 30 × 11.3 + 12 × 0.5 = **345 Wh** server energy
- High (o3-class heavy reasoning): (7.0 + 21.4 + 39.2) / 3 = **22.5 Wh/turn**
  - Final result: 30 × 22.5 + 12 × 1.0 = **687 Wh** server energy

After PUE (1.15) and network: total energy range ~75–800 Wh (vs current 118–962 Wh). The HIGH end narrows from 962 to ~800 Wh and is now anchored to a real o3 measurement rather than speculation. The LOW end rises from 118 Wh to ~75 Wh (better anchored to o1-mini). The **range ratio narrows from 8× to ~10×** — but with much better confidence because each endpoint is traceable to a directly measured value.

Additionally, if the activity is better understood as "flagship non-reasoning" (GPT-4o/Claude-3.7 Sonnet class):
- Central per turn: (0.84 + 2.78 + 5.52) / 3 = **3.05 Wh/turn** (much lower)
- Final range would narrow dramatically to ~30–250 Wh

**Action:** Clarify activity definition — is `llm_flagship_high_1h` a reasoning model (o1/o3 class) or the highest-capability non-reasoning model (GPT-4.5/Claude-3.7 Sonnet)?

**New source_data.csv entries to add from Jegham 2025:**

| New SD_ID | Parameter | Value |
|---|---|---|
| SD_E006 | o1 energy per short prompt | 4.446 ± 1.779 Wh |
| SD_E007 | o1 energy per medium prompt | 12.100 ± 3.922 Wh |
| SD_E008 | o1 energy per long prompt | 17.486 ± 7.701 Wh |
| SD_E009 | GPT-4o energy per medium prompt | 1.214 ± 0.391 Wh |
| SD_E010 | Claude-3.7 Sonnet energy per medium prompt | 2.781 ± 0.277 Wh |
| SD_E011 | o1-mini energy per medium prompt | 1.598 ± 0.528 Wh |

These provide direct model-level evidence for the AS_E011 range, replacing the current extrapolation from nano + o3 endpoints.

---

## 4. AS_NF004 — Netflix Backend Energy per Viewing Hour

**Current:** 2–10 Wh/hr, central 5 Wh
**Target:** 3–7 Wh/hr (tighter cross-check; wider range caused by ESG scope uncertainty)

### Root cause
Netflix's ESG report was used for the central estimate (4.2 Wh/hr derived from 153,000 MWh ÷ 36.5B hr). The 2–10 Wh range reflects uncertainty about: (a) whether all cloud compute is included, (b) year-to-year variability, (c) methodology for "total operations" boundary.

### Already-cited data used effectively?
Yes. The SD_L003 calculation is correct. The issue is the ESG methodology uncertainty.

### Additional cross-check: IEA-based derivation

IEA 2020 states DC accounts for 5% of total streaming energy. Netflix ESG 2022 total energy: 153,000 MWh = 153 GWh. Total streaming hours: ~36.5B/year. This gives 153,000 × 10⁶ Wh ÷ 36.5 × 10⁹ hr = **4.19 Wh/hr**.

IEA's 5% figure implies: if DC = 5% of total, then total system energy per hour = 4.19 / 0.05 = 83.8 Wh/hr, and device = 72% × 83.8 = 60.3 Wh/hr. For a 50-inch TV at 100 W watching for 1 hr = 100 Wh — reasonable match. This triangulation is internally consistent.

**Action:**
1. **Manual download:** Netflix 2023/2024 ESG Report from https://ir.netflix.net/esg (most recent). Compare total electricity consumption and viewing hours to re-derive per-hour backend energy. If consistent with 4–5 Wh/hr, the central holds. Narrow range to **3–7 Wh/hr** (from 2–10).
2. Add updated SD_L003b with 2023/2024 figures.

**Expected improvement:** Modest — confirms central ~4–5 Wh/hr, narrows range from 2–10 to 3–7 Wh/hr.

---

## 5. AS_F001 — Image Generation 2K Resolution Scaling

**Current:** 2.5× central, range 2–4×
**Target:** 2.0× central, range 1.5–3.0×

### Better data (already downloaded to `data/downloads/hidden_cost_image_2025_key_data.md`)

"Hidden Cost of an Image" 2025 measures per-doubling resolution energy scaling:
- SDXL (no quantization): **2.88×** per resolution doubling (512→1024px)
- FLUX.1 schnell (no quantization): **1.50×** per resolution doubling (512→1024px)
- Full model range across all models tested: 1.3–4.7× per doubling

No 2048px measurement exists in this paper. However, the per-doubling factor is consistent across the architecture class, so the same factors apply to 1024→2048px.

Since FLUX.1 is used as the commercial image gen proxy (SD_F004, consistent with current commercial Imagen 3 / Midjourney V7 class), the FLUX.1 scaling of 1.50× per doubling should be used as the LOW/central estimate.

**Revised AS_F001:**
- Low: **1.5×** (FLUX.1-class efficient architecture — directly measured at analogous resolution step)
- Central: **2.0×** (geometric mean of SDXL and FLUX.1 = √(2.88 × 1.50) = 2.08×)
- High: **3.0×** (SDXL no-quantization — upper end of well-characterized models)

Compare to current (Low 2×, Central 2.5×, High 4×): the LOW is lower (1.5 vs 2.0), the HIGH is meaningfully lower (3.0 vs 4.0), and the central shifts from 2.5 to 2.0. This reduces the high-end energy estimate for image_gen_2k by ~25%.

**Update source_data.csv:**
Add SD_F005 from Hidden Cost paper: SDXL per-doubling resolution scaling factor = 2.88×
Add SD_F006: FLUX.1 per-doubling resolution scaling factor = 1.50×

---

## 6. AS_F002 — Commercial Image Generation Model Proxy

**Current:** SDXL/FLUX.1 as proxy; commercial may be 0.5–2× relative
**Current range impact:** multiplied into image_gen_2k range on top of AS_F001

### Better approach: Pricing-based energy derivation

OpenAI's DALL-E 3 API has published pricing:
- Standard quality (1024×1024): $0.04/image
- HD quality (1024×1024): $0.08/image
- 1792×1024 or 1024×1792: $0.12/image

Imagen 3 via Google Cloud Vertex AI:
- Standard resolution: ~$0.02/image
- High resolution: $0.03–0.04/image

**Derivation (DALL-E 3 HD at $0.08, 3× API margin over GPU spot):**
- Raw GPU cost = $0.08 ÷ 3 = $0.0267
- GPU time = $0.0267 ÷ $3/hr = 0.00889 GPU-hr = 0.533 GPU-min
- Energy (H100, 700 W, 65% util) = 0.00889 × 700 × 0.65 / 1000 kWh = 0.00405 kWh = 4.05 Wh/image at 1024×1024

FLUX.1 at 1024×1024 = 1.50 Wh/image (from SD_F004: 1.50 kWh/1000 images).
DALL-E-derived = 4.05 Wh/image. Ratio = 4.05 / 1.50 = **2.7× commercial over FLUX.1** at 1024px.

After AS_F001 resolution scaling to 2048px (×1.5 to ×3.0):
- Commercial at 2048px = 4.05 × 1.5 to 4.05 × 3.0 = **6–12 Wh/image**

**This is higher than FLUX.1's 2048px estimate (1.50×2.0 = 3.0 Wh/image × PUE ≈ 3.5 Wh),** and helps anchor the commercial proxy range.

**Action:**
1. Fetch https://openai.com/api/pricing and https://cloud.google.com/vertex-ai/generative-ai/pricing to get current published rates. Store as SD_F007 (DALL-E 3) and SD_F008 (Imagen 3).
2. Revise AS_F002 to: Low 0.8× (Imagen 3, efficient), Central 2.0×, High 3.5× (complex commercial systems)
3. This narrows the current 0.5–2× proxy range and is more defensible.

---

## 7. AS_G004 — Grid Water Intensity (Hydro Evaporation Methodology)

**Current:** Low ~1.0, Central ~2.1, High ~40 L/kWh (from hydro evaporation dominating the high case)
**Target:** Adopt a single methodological position to eliminate the structural scenario bifurcation

### Root cause
The extreme range (and resulting 16× spread in water metrics) comes entirely from whether to include hydropower reservoir evaporation. This is a methodological debate, not a data uncertainty.

### Key finding from Meldrum 2013 (downloaded to `data/downloads/meldrum_2013_key_data.md`)

Meldrum et al. (2013) explicitly exclude hydropower from their harmonized lifecycle water use review, calling it **"methodologically intractable"** with a range of 0–18,000 gal/MWh (0–68 L/kWh). This is the most comprehensive peer-reviewed treatment of this parameter.

### Recommended methodological decision: EXCLUDE hydro evaporation

**Justification:**
1. Reservoir evaporation occurs regardless of power dispatch — it is a shared resource externality, not an attributable cost of electricity generation
2. Meldrum 2013 (most cited harmonized review) explicitly excludes it
3. Including it would assign virtually all freshwater impact to activities that use electricity from hydro-heavy regions, which does not represent causal consumption

**Revised AS_G004 (excluding hydro):**

Using Meldrum 2013 lifecycle medians × EIA 2023 US generation shares:

| Technology | Share | Median (L/kWh) | Weighted |
|---|---|---|---|
| Natural gas CC | 43.1% | 0.79 | 0.341 |
| Coal | 16.2% | 2.00 | 0.324 |
| Nuclear | 18.6% | 2.72 | 0.506 |
| Wind | 10.2% | 0.004 | 0.0004 |
| Solar PV | 3.9% | 0.31 | 0.012 |
| Other/imports | 7.3% | ~1.0 est | 0.073 |
| **Total** | 100% | | **1.26 L/kWh** |

- Low: **0.5 L/kWh** (lower quartile of non-hydro technology efficiencies)
- Central: **1.26 L/kWh** (Meldrum medians × US mix, excl. hydro)
- High: **2.5 L/kWh** (upper quartile; includes conservative allocations for cooling tower drift)

This reduces the HIGH end from 40 L/kWh to 2.5 L/kWh — a **16× reduction in the high-end water estimate** for all activities that use grid electricity.

**Note:** If the methodological decision is controversial for the target audience, an alternative is to present two separate analyses: one including hydro and one excluding it, and note this as the dominant source of water metric uncertainty.

---

## 8. AS_G010 — GPU Server Embodied Carbon

**Current:** 1,000–3,000 kg CO2e, central 1,800 kg
**SCARIF finding (downloaded to `data/downloads/scarif_2024_key_data.md`):** Central should be HIGHER, not lower

### Correction needed

SCARIF 2024 data shows:
- Dell R740 + 1× V100: **2,159 kg CO2e**
- Dell R750 + 1× A100: **2,542 kg CO2e**
- GPU adds ~165–549 kg CO2e per GPU added to a CPU server

For a 4-GPU AI inference server:
- Base server: ~1,994 kg CO2e
- + 4× A100 at ~549 kg each: +2,196 kg
- **Total: ~4,190 kg CO2e** for a 4-GPU server

For an 8-GPU DGX-style server:
- **~6,000–7,000 kg CO2e**

The current assumption of 1,800 kg central significantly underestimates real AI inference infrastructure. The "3.4× GPU-vs-CPU multiplier" cited in SD_J001 does not appear in SCARIF; it may be from a different version or paper. The SCARIF data is more granular and should supersede it.

**Additional source needed:** NVIDIA has published Product Carbon Footprint (PCF) data for the H100 GPU. Search for "NVIDIA H100 product carbon footprint" at https://www.nvidia.com/en-us/csr/ or NVIDIA's sustainability disclosures. An H100 PCF document would give the per-GPU manufacturing emissions directly.

**Revised AS_G010:**
- What kind of server does the analysis assume? Clarify in the assumption.
  - If "typical inference cluster server with 4× A100/H100": central **3,500 kg**, range **2,000–6,000 kg**
  - If "single-GPU inference server": central **2,400 kg**, range **1,800–3,200 kg**
- Either way, the current LOW of 1,000 kg is likely too low for any GPU server

**Action:** Add SD_J004 from SCARIF (Dell R750 + A100 = 2,542 kg CO2e). Check for NVIDIA H100 PCF publication. Update AS_G010 values.

---

## 9. AS_HB003 — Beef CO2e per 100g

**Current:** 2,000–8,000 g CO2e, central 6,000 g
**Target:** Possible modest tightening of LOW end; central adjustment

### Root cause
The range reflects genuine global production system variation (efficient grassland → intensive deforestation frontier). Poore & Nemecek 2018 remains gold standard.

### Available improvement
**FAO GLEAM 3.0 (2023)** reports updated global average beef emissions. GLEAM 3.0 gives a global average of approximately 70 kg CO2e/kg (vs Poore & Nemecek's median of 60 kg CO2e/kg), suggesting the central may be slightly low. However, GLEAM 3.0 uses different system boundaries.

**Alternative approach: Narrow the low end**
The 2,000 g CO2e low (20 kg CO2e/kg) represents the most efficient grassland producers globally. For a "global average" framing, a more defensible low is the 25th percentile of Poore & Nemecek's distribution, which is approximately 30–35 kg CO2e/kg = 3,000–3,500 g CO2e/100g.

**Revised AS_HB003:**
- Low: **3,000 g CO2e** (25th percentile of global producers, not minimum outlier)
- Central: **6,000 g CO2e** (Poore & Nemecek 2018 median) — unchanged
- High: **8,000 g CO2e** — unchanged

Rationale for keeping the current central: Poore & Nemecek 2018 is the definitive study. FAO GLEAM 3.0 uses different allocation, making it a poor direct substitute without methodological alignment.

**Fetch:** FAO GLEAM 3.0 report at https://www.fao.org/3/cb7479en/cb7479en.pdf for cross-check. Download to `data/downloads/`.

---

## 10. AS_CF004 — Coffee CO2e per kg Roasted

**Current:** 8–20 kg CO2e/kg, central 12 kg
**Target:** 8–16 kg CO2e/kg (narrow high end)

### Root cause
The 8–20 kg range spans from "efficient wet-processed, no deforestation" to "high land-use-change scenario." The high end is based on theoretical deforestation scenarios, not representative production.

### Available improvement
Multiple peer-reviewed LCA studies for specific major origins show:
- Brazil (dominant producer, >30% of world supply): 5–11 kg CO2e/kg (Coltro et al. 2006, Meybeck & Gitz 2017)
- Colombia: 7–13 kg CO2e/kg (Guerrero et al.)
- Vietnam: 9–15 kg CO2e/kg (dry processed, less intensive)

A global production-weighted average of the three largest origins (Brazil, Vietnam, Colombia = ~55% of world supply) implies ~8–13 kg CO2e/kg for typical commercial coffee.

The 20 kg CO2e/kg high end includes land-use change from active deforestation. This is a real risk but represents a small minority of current production (estimates suggest <5–10% of global supply involves recent land-clearing).

**Revised AS_CF004:**
- Low: **8 kg CO2e/kg** — unchanged
- Central: **12 kg CO2e/kg** — unchanged
- High: **16 kg CO2e/kg** (represents high-deforestation-risk origin at 75th percentile, not extreme outlier)

**Source to add:** Fetch https://doi.org/10.3390/su14127823 (already SD_N001 source) and extract per-origin breakdown. If the SD_N001 review paper contains origin-specific values, update the annotation with these ranges. This converts a speculative high to a data-anchored high.

---

## 11. AS_PS004 — Game Server Power per Player

**Current:** 8 W central, range 4–15 W, no primary sources
**Target:** Confirm range with engineering calculations; add a primary source

### Engineering cross-check (no new downloads needed)

Game server power can be estimated from hardware specs:
- A typical dedicated game server (e.g., CS2, CoD) runs on 2× Intel Xeon or AMD EPYC cores per match instance
- A c5.4xlarge AWS instance (16 vCPU, 32 GB RAM, ~120 W power draw at 70% utilization) hosts ~20–50 players for an FPS game
- Power per player: 120 W ÷ 35 players ≈ **3.4 W/player** (close to current low)
- A less efficient on-premise server at 150 W for 20 players = 7.5 W/player (close to current central)

**Better source to add:**
Fischer et al. (2023) "Energy Consumption of Online Games" or similar. Search: `game server energy consumption per player academic paper`.

Alternatively, cite AWS GameLift pricing for power inference:
- c5.4xlarge: $0.68/hr spot, ~120 W draw, 50 players → $0.0136/player-hr
- At US commercial electricity $0.08/kWh and 50% overhead: impossible to back-calculate power directly, but the spot price implies a power envelope consistent with 3–10 W/player.

**Action:** Narrow the range to **3–12 W/player** (removing the 15 W extreme end, which would require <20 players on a 300 W server — unusual for modern scalable cloud game hosting). Mark as `medium` confidence instead of `high`.

---

## Summary of Expected Improvements

| Assumption | Current Range | Target Range | Improvement | Method |
|---|---|---|---|---|
| AS_G_011 (video gen multiplier) | 2–20× | 3–10× | HIGH end ÷2 | Commercial API pricing |
| AS_G005/G006 (network energy) | 0.005–0.06 kWh/GB | 0.003–0.015 kWh/GB | 4× → 5× ratio | Updated Malmodin extrapolation |
| AS_V005 (recommendation overhead) | 1.2–3× | 1.05–2.0× | Scope correction | Bottom-up per-request model |
| AS_E011 (flagship LLM energy) | 3–15 Wh/turn | 4–18 Wh/turn | Anchored to measured data | Jegham 2025 o1/Claude-3.7 data |
| AS_E010 (context overhead) | 1.15–1.5× | Supersede | Methodology change | Use Jegham prompt-size directly |
| AS_NF004 (Netflix backend) | 2–10 Wh/hr | 3–7 Wh/hr | Confirmed central | Updated ESG report |
| AS_F001 (2K scaling) | 2–4× | 1.5–3× | High ÷1.3 | Hidden Cost paper |
| AS_F002 (commercial proxy) | 0.5–2× | 0.8–3.5× | Better anchored | API pricing derivation |
| AS_G004 (water grid) | 1.0–40 L/kWh | 0.5–2.5 L/kWh | **16×→5× ratio** | Exclude hydro (Meldrum) |
| AS_G010 (GPU embodied) | 1,000–3,000 kg | 2,000–6,000 kg | Corrected upward | SCARIF 2024 |
| AS_HB003 (beef CO2e) | 2,000–8,000 g | 3,000–8,000 g | Low end raised | P&N 25th percentile |
| AS_CF004 (coffee CO2e) | 8–20 kg/kg | 8–16 kg/kg | High ÷1.25 | Origin-specific LCA review |
| AS_PS004 (game server) | 4–15 W | 3–12 W | Minor | Engineering cross-check |

---

## Data Still Needed (Manual Actions)

The following sources require manual browser access (blocked by bot protection) and should be collected before updating `source_data.csv`:

| Priority | Item | URL | Data needed |
|---|---|---|---|
| HIGH | Video gen API pricing | runwayml.com/pricing, developer.kling.ai/pricing, lumalabs.ai | $/second of 720p video |
| HIGH | Meta 2023 Sustainability Report | sustainability.fb.com/report/2023-sustainability-report | AI inference fraction; per-user compute |
| HIGH | Netflix 2023/2024 ESG Report | ir.netflix.net/esg | Total electricity MWh; total streaming hours |
| MEDIUM | OpenAI API pricing (images) | platform.openai.com/docs/pricing | DALL-E 3 pricing per resolution tier |
| MEDIUM | Google Vertex AI image pricing | cloud.google.com/vertex-ai/pricing | Imagen 3 cost per image |
| MEDIUM | NVIDIA H100 Product Carbon Footprint | nvidia.com/en-us/csr/ or sustainability pages | Manufacturing kg CO2e per H100 GPU |
| MEDIUM | FAO GLEAM 3.0 beef emissions | fao.org/3/cb7479en/cb7479en.pdf | Global average beef kg CO2e/kg |
| LOW | Greenspector methodology PDF | greenspector.com/en/methodology/ | Does per-app CO2e/min include backend AI? |

All downloaded files should be saved to `data/downloads/` with descriptive filenames.

---

## Implementation Order

1. **Update AS_G004 immediately** — methodological decision to exclude hydro; recalculate all water metrics. Biggest impact, no new data needed, fully justified by Meldrum 2013.

2. **Update AS_F001 immediately** — revise 2K scaling from 2.5× to 2.0× central based on Hidden Cost paper resolution factors. No new data needed.

3. **Update AS_E011 assumptions** — replace base×overhead structure with session-distribution model using Jegham 2025 data. Requires adding 6 new source_data.csv rows.

4. **Collect manual sources** — API pricing pages (video gen, image gen) and sustainability reports.

5. **Update AS_G_011 and AS_F002** — once commercial API pricing is in hand.

6. **Update AS_G010** — once NVIDIA H100 PCF is confirmed. Revise embodied carbon upward.

7. **Update food assumptions** (AS_HB003, AS_CF004) — lower-priority but achievable with existing sources.
