# Resource Use Comparison: LLM Conversations, Image/Video Generation, Social Media, and Driving

**Date:** 2026-03-20
**Status:** Final — generated from `analysis.ipynb` outputs
**Inputs:** `activities.csv`, `source_data.csv`, `assumptions.csv`
**Outputs:** `final_results.csv`, `figures/comparison_overview.png`, `figures/co2e_comparison.png`

---

## Objective

Estimate and compare three resource metrics — energy (Wh), CO₂e (g), and freshwater consumption (L) — for eight human activities spanning AI, social media, and transportation. All estimates carry explicit low/central/high ranges and confidence levels.

---

## The Eight Activities

| ID | Label | Functional Unit |
|----|-------|-----------------|
| `llm_light_medium_10msg` | LLM chat, light/medium model | 10-message conversation |
| `llm_flagship_high_10msg` | LLM chat, flagship + extended reasoning | 10-message conversation |
| `image_gen_2k` | AI image generation, 2K resolution | 1 image |
| `video_gen_5s_720p` | AI video generation, 5 s 720p | 1 clip |
| `social_upload_image_2k_1y` | Social media image upload + 1-year storage/delivery | 1 image, 1 year |
| `social_upload_video_5s_720p_1y` | Social media video upload + 1-year storage/delivery | 1 clip, 1 year |
| `social_feed_10min` | Social media feed scrolling | 10 minutes |
| `gasoline_car_5km` | Gasoline car trip | 5 km |

---

## Methodology Summary

### Scope

All estimates include:
- Direct device power consumption
- Backend compute (inference, transcoding, storage, CDN delivery)
- Data-centre overhead via PUE (central 1.15)
- Network transmission energy (WiFi/mobile 50/50 mix; central 0.0325 kWh/GB)
- For social media: recommendation engine and ad-tech overhead (1.5× multiplier, central)
- For LLMs: amortised training share (~1% of inference energy — negligible)
- For car: well-to-wheel (fuel upstream extraction, refining, transport + combustion)

Excluded (by design): device manufacturing, corporate overhead, fuel retail infrastructure.

### Metrics

- **Energy:** primary energy in Wh. For electricity-using activities, this is electrical energy; for the car, it is WTW primary fuel energy.
- **CO₂e:** grams. Electricity activities use average grid CO₂ intensity (IEA 2024 global average 445 gCO₂e/kWh central). Car uses JRC WTW v5 emission factors.
- **Freshwater:** litres consumed (not withdrawn). Electricity activities use a grid-weighted average of technology-specific consumption factors (Macknick 2012 × EIA 2023 US mix). Car uses upstream fuel-cycle water (Gleick 2009).

### Electricity Grid Assumptions

| Scenario | CO₂ intensity | Water intensity |
|----------|--------------|-----------------|
| Low | 368 gCO₂e/kWh (US eGRID 2023) | 1.29 L/kWh (hydro excluded) |
| Central | 445 gCO₂e/kWh (IEA 2024 global) | 2.26 L/kWh (hydro at median) |
| High | 550 gCO₂e/kWh (coal-heavy scenario) | 3.57 L/kWh (hydro at upper) |

---

## Results

### CO₂e (g CO₂e)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (10 msg) | 0.5 | **1.3** | 3.8 | medium |
| LLM flagship/reasoning (10 msg) | 6.5 | **21.0** | 59.3 | low |
| Image generation 2K | 1.1 | **2.6** | 8.9 | low |
| Video generation 5 s 720p | 10.1 | **44.8** | 539 | very low |
| Upload image 2K (1 yr) | 0.03 | **0.08** | 0.3 | medium |
| Upload video 5 s (1 yr) | 0.6 | **1.6** | 5.9 | medium |
| Feed scroll 10 min | 1.2 | **4.9** | 59.3 | low |
| Gasoline car 5 km | 841 | **996** | 1227 | high |

### Energy (Wh)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (10 msg) | 1.4 | **2.9** | 6.9 | medium |
| LLM flagship/reasoning (10 msg) | 17.6 | **47.2** | 107.8 | low |
| Image generation 2K | 3.0 | **5.8** | 16.1 | low |
| Video generation 5 s 720p | 27.5 | **100.6** | 980 | very low |
| Upload image 2K (1 yr) | 0.07 | **0.17** | 0.54 | medium |
| Upload video 5 s (1 yr) | 1.6 | **3.5** | 10.7 | medium |
| Feed scroll 10 min | 3.2 | **11.0** | 107.8 | low |
| Gasoline car 5 km | 3321 | **3922** | 4819 | high |

### Freshwater (L)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (10 msg) | 0.002 | **0.006** | 0.025 | low |
| LLM flagship/reasoning (10 msg) | 0.023 | **0.106** | 0.385 | low |
| Image generation 2K | 0.004 | **0.013** | 0.058 | low |
| Video generation 5 s 720p | 0.035 | **0.227** | 3.497 | very low |
| Upload image 2K (1 yr) | <0.001 | **0.0004** | 0.002 | low |
| Upload video 5 s (1 yr) | 0.002 | **0.008** | 0.038 | low |
| Feed scroll 10 min | 0.004 | **0.025** | 0.384 | low |
| Gasoline car 5 km | 1.05 | **1.76** | 2.48 | medium |

---

## Per-Activity Discussion

### LLM Light/Medium Chat (1.3 g CO₂e central)

A 10-message conversation with a lightweight model (GPT-4.1 nano class) uses approximately 2.9 Wh and emits ~1.3 g CO₂e — comparable to charging a smartphone for 10–15 minutes or streaming about 10 seconds of video. The dominant cost is server inference compute; network transmission is negligible (<1% of total). Confidence is medium: the Jegham 2025 direct energy benchmark anchors the estimate, but per-turn energy varies with prompt length and hardware generation.

### LLM Flagship/Reasoning Chat (21 g CO₂e central)

Extended-reasoning flagship models (o3 / Claude 3.5+ class) are estimated at ~47 Wh and 21 g CO₂e per 10-message conversation. This is roughly 16× more than a light model conversation, driven entirely by compute-intensive chain-of-thought reasoning. The range is wide (6.5–59 g CO₂e, 9× span) because inference compute for reasoning models is not publicly disclosed. The central estimate interpolates between Jegham 2025 nano measurements (0.42 Wh/turn) and o3 extreme values (33 Wh/turn), assuming moderate reasoning intensity.

### Image Generation 2K (2.6 g CO₂e central)

A single 2K AI image costs ~5.8 Wh and 2.6 g CO₂e. The base estimate uses open-source diffusion model benchmarks (Luccioni 2023, Hidden Cost 2025), with a 2.5× resolution scaling assumption for 2K vs 1024px. Commercial proprietary generators (Imagen 3, Midjourney V7) are not directly measured; open-source SDXL/FLUX.1 serve as proxies. The 8× low-to-high range reflects both resolution scaling uncertainty and the open-source/commercial gap.

### Video Generation 5 s 720p (44.8 g CO₂e central)

Video generation has the highest uncertainty in the analysis (span ratio: 53× for CO₂e). The central estimate of ~101 Wh and 45 g CO₂e derives from Open-Sora 2.0 open-source benchmarks scaled by a 5× commercial quality multiplier. Frontier commercial video generators (Veo 3.1, Sora class) do not disclose compute requirements. The high scenario (980 Wh, 539 g CO₂e) reflects a 20× commercial multiplier, which cannot be ruled out. This is the most poorly constrained estimate in the analysis.

### Social Upload — Image 2K, 1 Year (0.08 g CO₂e central)

Uploading and storing a single 2K image for one year is very low cost: ~0.17 Wh and 0.08 g CO₂e. Upload network transmission, backend image processing (5 derivative versions), and CDN storage across 3 geographic regions all contribute, but even at high estimates (0.3 g) the footprint is negligible compared to the act of generating the image. Confidence is medium because storage energy intensity (kWh/TB/yr) is well-characterized.

### Social Upload — Video 5 s, 1 Year (1.6 g CO₂e central)

Video upload costs more (~3.5 Wh, 1.6 g CO₂e) due to the 40 MB source file, transcoding to 4 output profiles, and larger storage footprint. Even so, the energy is dominated by the original generation step if AI-generated, and by playback delivery over 1 year for user-uploaded content. The range (0.6–5.9 g CO₂e) primarily reflects network energy intensity uncertainty.

### Social Media Feed Scroll, 10 min (4.9 g CO₂e central)

A 10-minute social media session is estimated at 11 Wh and 4.9 g CO₂e. The components are: device power (~0.3 Wh, 3%), network transmission (~4.9 Wh, 44%), and data-centre delivery plus recommendation/ad-tech overhead (~5.8 Wh, 53%). The ad-tech and recommendation inference overhead (1.5× multiplier on DC delivery) is the most poorly constrained component; the high scenario (3× multiplier) drives a near-60 g CO₂e upper bound. The 50× span ratio reflects genuine methodological uncertainty — no major platform discloses per-session AI inference energy.

### Gasoline Car Trip, 5 km (996 g CO₂e central)

The car trip dominates all other activities by 1–2 orders of magnitude: 996 g CO₂e and 3922 Wh (primary fuel energy) for 5 km. This is well-characterised (confidence: high), drawing on JRC WTW v5 emission factors and WLTP real-world fuel consumption data. The 1.5× low-to-high span is tight by comparison with the digital activities. Even the lowest estimate (841 g CO₂e) is 14× higher than the highest estimate for any digital activity except video generation at its extreme upper bound.

---

## Comparative Discussion

### Scale ordering (CO₂e, central estimates)

```
Gasoline car 5 km    ████████████████████████████████████████  996 g
Video gen 5 s        ████                                       45 g
LLM flagship 10 msg  ██                                         21 g
Feed scroll 10 min   ▌                                           5 g
Image gen 2K         ▎                                           2.6 g
Upload video 1 yr    ▎                                           1.6 g
LLM light 10 msg     ▏                                           1.3 g
Upload image 1 yr    ·                                           0.08 g
```

The gasoline car dwarfs all digital activities. A single 5 km car trip emits more CO₂e than approximately:
- 770 light LLM conversations
- 47 flagship LLM conversations
- 383 AI-generated 2K images
- 22 AI-generated 5 s videos (at central estimate)
- 200 ten-minute social media sessions

### What dominates each activity

- **LLMs:** Server inference compute (>95%); network and device negligible.
- **Image generation:** Diffusion model inference compute (>95%).
- **Video generation:** Generative model inference compute (>99%). Uncertainty from commercial compute multiplier dominates the range.
- **Social feed:** Network transmission (~44%) and DC recommendation/ad-tech (~53%) split roughly evenly; device is minor (~3%).
- **Social upload:** Processing at upload time is negligible; storage cost scales with retention period.
- **Gasoline car:** Fuel combustion (~87%); upstream extraction/refining adds 13–18%.

### Hidden costs and where they matter most

**For digital activities,** the recommendation system and ad-tech inference overhead is the least transparent component. Platforms such as Meta, TikTok, and YouTube run large AI inference workloads to personalise each feed request; the energy cost is embedded in data-centre electricity use but not separately reported. This overhead can easily dominate the raw content delivery cost for a social feed session.

**For LLM reasoning models,** the inference energy is 10–100× higher than lightweight models but the exact multiplier is undisclosed. Users who assume "AI queries are cheap" based on lightweight model benchmarks may underestimate flagship model costs by an order of magnitude.

**For the car,** the upstream water footprint (1.76 L central for 5 km) is often overlooked — roughly 4.7 L of freshwater are consumed per litre of gasoline refined, primarily in crude oil extraction and refinery cooling.

---

## Uncertainty and Limitations

### Confidence levels

| Confidence | Meaning | Activities |
|------------|---------|------------|
| **high** | 1.5× or smaller span; anchored to primary measurements | Car trip |
| **medium** | 5–8× span; methodology well-defined but parameters uncertain | LLM light, image upload, video upload |
| **low** | 8–15× span; key component poorly measured | LLM flagship, image gen, social feed |
| **very low** | >20× span; no direct measurements for key component | Video generation |

### Major limitations

**Video generation:** No direct energy measurement exists for commercial frontier models. All estimates derive from open-source proxies scaled by an assumed quality multiplier. The 53× CO₂e span reflects genuine ignorance, not parameter uncertainty. Future disclosure from providers would substantially improve this estimate.

**LLM flagship inference:** Extended reasoning compute is not publicly disclosed. The 5 Wh/turn low to 15 Wh/turn high range is informed by endpoints (Jegham 2025 nano = 0.42 Wh; o3 measured = 33+ Wh) but the interpolation for moderate reasoning intensity is speculative.

**Grid water intensity:** Hydropower reservoir evaporation dominates the US grid-weighted average but has an extremely wide literature range (1,425–18,000 gal/MWh). All three water scenarios are methodologically defensible; this makes freshwater figures for electricity-using activities highly sensitive to the hydro boundary choice.

**Social media ad-tech overhead:** The 1.5× central multiplier is anchored to public Meta infrastructure energy disclosures but cannot be verified at per-session granularity. The 50× span ratio for social feed CO₂e is driven almost entirely by this multiplier.

**Network energy extrapolation:** The Aslan 2018 halving rate applied to 2024 yields a theoretical minimum of ~0.003 kWh/GB. A practical floor of 0.015 kWh/GB is applied for WiFi to reflect observed efficiency slowdown. The Mytton 2024 critique applies: for streaming, the marginal energy per additional GB is lower than the average per-GB figure implies, because network infrastructure costs are largely fixed.

### Scope exclusions

- Device manufacturing embodied carbon — excluded per scope; typically adds 30–80% of operational energy for smartphones over a 3-year life
- Corporate overhead (employees, offices, business travel) — excluded
- LLM model training — included only as amortised share (~0.001 Wh/query for GPT-4 class; <1% of inference energy at scale)
- Fuel delivery and retail infrastructure for gasoline — excluded

---

## Audit Trail

Every number in `final_results.csv` is traceable:

1. `final_results.csv` row → intermediate value in `analysis.ipynb` Section 8
2. Intermediate value → `source_data.csv` rows (via `based_on_source_value_ids`)
3. `source_data.csv` row → primary source (title, author, year, DOI/URL, page/section, extracted text)
4. Non-source choices → `assumptions.csv` row (with rationale and uncertainty impact)

Reviewers can follow: chart bar → result row → notebook cell → source row → original citation.

Source quality breakdown: 31 academic paper rows, 17 official document rows, 5 industry report rows, 2 engineering document rows (total 55 source data rows, 37 assumption rows).
