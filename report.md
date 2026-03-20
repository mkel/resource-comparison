# Resource Use Comparison: LLM Sessions, Image/Video Generation, Social Media, Driving, Streaming, Food, and Gaming

**Date:** 2026-03-20
**Status:** Final — generated from `analysis.ipynb` outputs
**Inputs:** `activities.csv`, `source_data.csv`, `assumptions.csv`
**Outputs:** `final_results.csv`, figures in `figures/`

---

## Objective

Estimate and compare three resource metrics — energy (Wh), CO₂e (g), and freshwater consumption (L) — for twelve human activities spanning AI, social media, transportation, video streaming, food/beverage, and gaming. All estimates carry explicit low/central/high ranges and confidence levels.

Activities are defined at a session or event scale so they are broadly comparable in duration and user effort.

---

## The Twelve Activities

| ID | Label | Functional Unit |
|----|-------|-----------------|
| `llm_light_medium_1h` | LLM chat, light/medium model — 1 h session | 1-hour session (60 messages, 12 web searches) |
| `llm_flagship_high_1h` | LLM chat, flagship + extended reasoning — 1 h session | 1-hour session (60 messages, 12 web searches) |
| `image_gen_2k` | AI image generation, 2K resolution | 1 image |
| `video_gen_5s_720p` | AI video generation, 5 s 720p | 1 clip |
| `social_upload_10images_2k_1y` | Social media — upload 10 images + 1-year storage/delivery | 10 images, 1 year |
| `social_upload_video_30s_720p_1y` | Social media — upload 30 s video + 1-year storage/delivery | 1 clip (30 s), 1 year |
| `social_feed_1h` | Social media feed scrolling — 1 h | 1-hour session |
| `gasoline_car_5km` | Gasoline car trip | 5 km |
| `netflix_movie_2h_wifi_50in_led` | Netflix 2-hour movie, WiFi + 50″ LED TV | 1 movie (2 h) |
| `hamburger_100g_beef_patty` | Hamburger with 100 g beef patty (no cheese) | 1 hamburger |
| `coffee_1l_black` | 1 litre of black drip coffee | 1 litre brewed |
| `ps5_multiplayer_2h_wifi_50in_led` | PS5 online multiplayer gaming, WiFi + 50″ LED TV | 1 session (2 h) |

---

## Scaling Methodology Note

Four activities were revised from shorter/smaller baselines to session-scale definitions. Before computing, linearity of scaling was explicitly assessed:

**LLM 1-hour sessions — non-linear.** A 60-message session involves growing context across turns. With KV-caching, only new tokens are prefilled per turn (keeping prefill cost roughly constant), but KV-cache memory bandwidth overhead grows with context depth, adding ~20–30% energy by end of session. Twelve web-search tool calls inject ~1,000 tokens each into context (vs 2 × 500 tokens in the old 10-message case), further expanding the context window. For flagship reasoning models, accumulated problem complexity at later turns may deepen reasoning chains non-linearly. The 1-hour estimate is **8–9× the 10-message estimate** rather than 6× (the naive proportional multiplier). Method: explicit per-turn energy × 30 turns × context-overhead factor + tool calls.

**Social feed 1-hour — approximately linear.** User behaviour assumptions (playback fraction, skipped-video rate) are approximately stationary over a 1-hour session; per-session fixed overhead (app startup, first fetch) is small (<5% of data volume). The result is **≈6× the 10-minute estimate**, consistent with near-linear scaling. Ad-tech overhead multiplier is the dominant uncertainty regardless of session length.

**10-image upload — approximately linear.** Each image is a separate, independently processed upload. No batch-processing economies of scale apply. A small shared session overhead (0.05 Wh) is modelled explicitly but is negligible at the 10-image scale (<3% of total). Result is **≈10× the single-image estimate**.

**30-second video upload — approximately linear with explicit fixed-overhead modeling.** Transcoding and storage scale approximately linearly with duration. However, a fixed per-upload overhead (~1.5 Wh central: job setup, preview generation, moderation initiation, CDN registration) is now modelled separately from the duration-proportional transcoding cost. This overhead was implicitly bundled into per-second costs in the old 5-second case. At 30 seconds, the fixed component is ~7% of total. The result (**21 Wh central**) is ≈6× the 5-second estimate (3.5 Wh).

---

## Methodology Summary

### Scope

All estimates include:
- Direct device power consumption
- Backend compute (inference, transcoding, storage, CDN delivery)
- Data-centre overhead via PUE (central 1.15)
- Network transmission energy (WiFi/mobile 50/50 mix for social; WiFi only for streaming/gaming; central 0.015 kWh/GB)
- For social media: recommendation engine and ad-tech overhead (1.5× multiplier, central)
- For LLMs: amortised training share (~1% of inference energy — negligible)
- For car: well-to-wheel (fuel upstream extraction, refining, transport + combustion)
- For food/beverage: full supply-chain (cultivation, processing, roasting, transport, packaging) plus cooking energy; freshwater from agricultural blue-water consumption
- For streaming/gaming: TV display power, home router marginal, platform CDN/backend

Excluded (by design): device manufacturing, corporate overhead, fuel retail infrastructure, food waste after serving.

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
| LLM light/medium (1 h session) | 4.2 | **11.5** | 36.7 | medium |
| LLM flagship/reasoning (1 h session) | 43.4 | **162.7** | 529.0 | low |
| Image generation 2K | 1.1 | **2.6** | 8.9 | low |
| Video generation 5 s 720p | 10.1 | **44.8** | 539.0 | very low |
| Upload 10 images 2K (1 yr) | 0.3 | **0.8** | 3.0 | medium |
| Upload video 30 s (1 yr) | 3.0 | **9.4** | 49.4 | medium |
| Feed scroll 1 h | 7.0 | **29.4** | 355.6 | low |
| Gasoline car 5 km | 841 | **996** | 1,227 | high |
| Netflix movie 2 h | 60 | **138** | 646 | medium |
| Hamburger 100 g patty | 2,127 | **6,157** | 8,200 | medium |
| Coffee 1 L black | 422 | **756** | 1,566 | medium |
| PS5 gaming 2 h | 115 | **209** | 430 | medium |

### Energy (Wh)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (1 h session) | 11.5 | **25.9** | 66.7 | medium |
| LLM flagship/reasoning (1 h session) | 117.8 | **365.7** | 961.8 | low |
| Image generation 2K | 3.0 | **5.8** | 16.1 | low |
| Video generation 5 s 720p | 27.5 | **100.6** | 980.0 | very low |
| Upload 10 images 2K (1 yr) | 0.8 | **1.75** | 5.4 | medium |
| Upload video 30 s (1 yr) | 8.1 | **21.2** | 89.8 | medium |
| Feed scroll 1 h | 19.0 | **66.2** | 646.5 | low |
| Gasoline car 5 km | 3,321 | **3,922** | 4,819 | high |
| Netflix movie 2 h | 164 | **310** | 1,175 | medium |
| Hamburger 100 g patty | 975 | **1,303** | 1,769 | low |
| Coffee 1 L black | 754 | **1,163** | 1,787 | low |
| PS5 gaming 2 h | 313 | **469** | 781 | medium |

### Freshwater (L)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (1 h session) | 0.015 | **0.059** | 0.238 | low |
| LLM flagship/reasoning (1 h session) | 0.152 | **0.825** | 3.432 | low |
| Image generation 2K | 0.004 | **0.013** | 0.058 | low |
| Video generation 5 s 720p | 0.035 | **0.227** | 3.497 | very low |
| Upload 10 images 2K (1 yr) | 0.001 | **0.004** | 0.019 | low |
| Upload video 30 s (1 yr) | 0.010 | **0.048** | 0.320 | low |
| Feed scroll 1 h | 0.024 | **0.149** | 2.307 | low |
| Gasoline car 5 km | 1.05 | **1.76** | 2.48 | medium |
| Netflix movie 2 h | 0.21 | **0.70** | 4.19 | low |
| Hamburger 100 g patty | 46.7 | **62.4** | 77.9 | medium |
| Coffee 1 L black | 3.6 | **9.5** | 16.1 | medium |
| PS5 gaming 2 h | 0.40 | **1.06** | 2.79 | low |

---

## Per-Activity Discussion

### LLM Light/Medium Chat — 1-Hour Session (11.5 g CO₂e central)

A 1-hour session with a lightweight model (GPT-4.1 nano class) — defined as 60 messages (30 user + 30 assistant turns) and 12 web-search tool calls — uses approximately 25.9 Wh and emits ~11.5 g CO₂e. This is 8–9× the 10-message baseline (not 6×) because context growth across 30 assistant turns adds KV-cache memory bandwidth overhead (~20% central), and 12 web-search tool calls inject substantially more context (~12,000 tokens total) than the old 2-call baseline. The energy model scales from Jegham 2025 nano calibration (0.42 Wh/short-prompt), adjusted for longer output per turn (400 vs 300 tokens) and the context overhead factor. Confidence is medium: the per-turn energy is anchored to a direct 2025 benchmark, but context overhead for API-served models depends on serving system implementation.

### LLM Flagship/Reasoning Chat — 1-Hour Session (162.7 g CO₂e central)

A 1-hour extended-reasoning session with a flagship model (o3 / Claude 3.5+ class) is estimated at ~365.7 Wh and 162.7 g CO₂e. This is 14× a 1-hour light session and 7–8× the 10-message flagship baseline. The non-linearity is larger than for the light model: reasoning chains at later turns must attend over the full accumulated context, and accumulated problem complexity may trigger longer thinking chains. The context overhead factor is 1.3× central (vs 1.2× for the light model). The range remains very wide (43–529 g CO₂e, 12× span) because extended reasoning compute intensity is not publicly disclosed. A 1-hour flagship session is now comparable in CO₂e footprint to one Netflix movie or two short PS5 sessions.

### Image Generation 2K (2.6 g CO₂e central)

Unchanged from previous version. A single 2K AI image costs ~5.8 Wh and 2.6 g CO₂e. The base estimate uses open-source diffusion model benchmarks (Luccioni 2023, Hidden Cost 2025), with a 2.5× resolution scaling for 2K vs 1024px. Commercial generators are not directly measured; SDXL/FLUX.1 serve as proxies. The 8× low-to-high range reflects resolution scaling uncertainty and the open-source/commercial gap.

### Video Generation 5 s 720p (44.8 g CO₂e central)

Unchanged. Video generation has the highest uncertainty in the analysis (53× span for CO₂e). The central estimate of ~100.6 Wh and 44.8 g CO₂e derives from Open-Sora 2.0 benchmarks scaled by a 5× commercial quality multiplier. No commercial frontier model discloses compute requirements.

### Social Upload — 10 Images 2K, 1 Year (0.8 g CO₂e central)

Uploading and storing 10 separate 2K images for one year costs approximately 1.75 Wh and 0.8 g CO₂e. Each image is processed independently through the same pipeline (upload transmission, 5 derivative versions, moderation, 3-region CDN storage). A small shared session overhead (0.05 Wh) accounts for the only sub-linear component — it is <3% of total and does not materially affect results. Scaling from the single-image case is approximately linear (10×). Even at 10 images, the footprint is small compared to a single 1-hour LLM session.

### Social Upload — Video 30 s 720p, 1 Year (9.4 g CO₂e central)

A 30-second video upload and 1-year storage costs approximately 21.2 Wh and 9.4 g CO₂e. Upload network transmission (200 MB source, 6.5 Wh), transcoding (13.5 Wh: 1.5 Wh fixed overhead + 12.0 Wh duration-proportional for 4 profiles × 30s), and storage (1.2 Wh for 2.4 GB across 3 CDN regions) are the major components. The fixed per-upload overhead (~7% of total) is explicitly separated from duration-proportional costs. This is ≈6× the old 5-second estimate (3.5 Wh), consistent with approximately linear scaling in duration.

### Social Media Feed Scroll, 1 Hour (29.4 g CO₂e central)

A 1-hour social feed session — defined as 54 minutes of video playback plus 180 skipped videos (0.90 GB total data) — uses approximately 66.2 Wh and 29.4 g CO₂e. Components: device power (~1.8 Wh, 3%), network transmission (~29.3 Wh, 44%), and data-centre delivery plus recommendation/ad-tech overhead (~35.1 Wh, 53%). The result is ≈6× the 10-minute estimate, consistent with near-linear scaling: per-session fixed overhead is small and user engagement behaviour is approximately stationary over one hour. The dominant uncertainty is the ad-tech multiplier (1.2–3.0×), which drives the 51× span ratio (7–356 g CO₂e). A 1-hour social feed session has a CO₂e footprint comparable to a 1-hour light LLM session (~11.5 g), but with much wider uncertainty.

### Gasoline Car Trip, 5 km (996 g CO₂e central)

Unchanged. The car trip dominates digital activities by 1–2 orders of magnitude: 996 g CO₂e and 3922 Wh for 5 km. Well-characterised (confidence: high). The 1.5× span is tight relative to most activities.

### Netflix Movie, 2 h (138 g CO₂e central)

Unchanged. A 2-hour movie at 1080p: ~310 Wh and 138 g CO₂e. Display dominates (~200 Wh, 65%), with network (~90 Wh, 29%) and Netflix backend (~10 Wh, 3%) as secondary. A 1-hour LLM flagship session (163 g CO₂e central) now exceeds a 2-hour Netflix movie in expected CO₂e footprint, illustrating the compute intensity of reasoning-heavy AI.

### Hamburger, 100 g Beef Patty (6,157 g CO₂e central)

Unchanged. A single hamburger is the most CO₂e-intensive activity in the comparison: 6,157 g CO₂e, driven almost entirely by beef production (Poore & Nemecek 2018: 60 kg CO₂e/kg, giving 6,000 g for the 100 g patty). The freshwater footprint (~62.4 L blue water) is also very large. This activity dominates all others by 1–3 orders of magnitude in CO₂e.

### Coffee, 1 L Black Drip (756 g CO₂e central)

Unchanged. ~756 g CO₂e and 9.5 L freshwater central. Coffee cultivation dominates (95% of CO₂e). The range is 3.7× (422–1,566 g), reflecting variation in origin and processing.

### PS5 Online Multiplayer Gaming, 2 h (209 g CO₂e central)

Unchanged. ~469 Wh and 209 g CO₂e. Console power (~51%) and display (~43%) dominate. A 1-hour flagship LLM session (163 g CO₂e) now approaches a 2-hour PS5 session in footprint, highlighting that intensive AI use is in the same ballpark as major consumer electronics use.

---

## Comparative Discussion

### Scale ordering (CO₂e, central estimates)

```
Hamburger 100 g         ████████████████████████████████████████████████████  6,157 g
Gasoline car 5 km       ████████████████████████████████████  996 g
Coffee 1 L              ██████████████████████████████  756 g
PS5 gaming 2 h          ████████  209 g
Netflix movie 2 h       █████  138 g
LLM flagship 1 h        █████  163 g
Video gen 5 s           ██  45 g
Feed scroll 1 h         █  29 g
LLM light 1 h           ▌  12 g
Upload video 30 s 1yr   ▎  9.4 g
Image gen 2K            ▎  2.6 g
Upload 10 images 1yr    ·  0.8 g
```

Food activities and driving dominate all digital activities by 1–3 orders of magnitude in CO₂e. A single hamburger emits more CO₂e than approximately:
- 535 1-hour light LLM sessions
- 38 1-hour flagship LLM sessions
- 2,370 AI-generated 2K images
- 137 AI-generated 5 s videos (at central estimate)
- 209 1-hour social feed sessions
- 45 2-hour Netflix movies
- 6 5-km car trips

### Cross-category comparisons

**LLM vs. other digital activities:** A 1-hour flagship reasoning session (163 g CO₂e) now exceeds a 2-hour Netflix movie (138 g CO₂e) and approaches a 2-hour PS5 gaming session (209 g CO₂e). This makes the compute intensity of frontier AI visible at a session scale that is comparable to familiar entertainment activities. The light model (11.5 g CO₂e per hour) is much cheaper and comparable to a 1-hour social feed session (29.4 g CO₂e).

**Social feed vs. LLM:** A 1-hour social feed session (29.4 g CO₂e) is 2.5× more carbon-intensive than a 1-hour light LLM session (11.5 g CO₂e) at central estimates, but the ranges overlap substantially. The social feed uncertainty is larger (51× span vs 9× for light LLM) because ad-tech inference overhead is a major poorly-constrained component.

**Upload activities at session scale:** Uploading 10 images (0.8 g CO₂e) or a 30-second video (9.4 g CO₂e) remains low relative to the consumption activities. The 30-second video upload is now comparable to an AI image generation task (~2.6 g CO₂e), though both are negligible relative to food or driving.

**Food vs. digital:** The hamburger (6,157 g CO₂e) exceeds a 1-hour flagship LLM session + a 2-hour Netflix movie + a 2-hour PS5 session combined (~510 g CO₂e) by more than 12×. Coffee (756 g CO₂e) exceeds a 1-hour flagship LLM session (163 g CO₂e) by nearly 5×.

**Water footprint cross-category:** Food activities dominate water use. The hamburger (~62 L) uses 35× more blue water than driving 5 km, and roughly 90× more than a 2-hour Netflix movie. All digital activities consume well under 5 L of freshwater, with the flagship LLM 1-hour session the largest digital water user at ~0.83 L central.

### What dominates each activity

- **LLMs:** Server inference compute (>95%); network and device negligible. Context overhead and tool-call compute become significant at session scale.
- **Image generation:** Diffusion model inference compute (>95%).
- **Video generation:** Generative model inference compute (>99%). Commercial multiplier uncertainty dominates the range.
- **Social feed:** Network transmission (~44%) and DC recommendation/ad-tech (~53%) split roughly evenly; device is minor (~3%). Same proportions at 1-hour scale.
- **Social upload:** Processing at upload time is negligible per image; storage scales linearly with number of images and retention period. For video: transcoding dominates (64% central).
- **Gasoline car:** Fuel combustion (~87%); upstream extraction/refining adds 13–18%.
- **Netflix streaming:** TV display power (~65%); network transmission (~29%); Netflix backend (~3%). At 4K, network energy share grows to dominate.
- **Hamburger:** Beef production (~97% of CO₂e, ~88% of water); bun and cooking are minor.
- **Coffee:** Cultivation and roasting (~95% of CO₂e); brewing ~5%. Water similarly dominated by cultivation.
- **PS5 gaming:** Console power (~51%); display power (~43%); server backend (~3%); network data negligible.

### Hidden costs and where they matter most

**For flagship AI reasoning sessions,** the inference energy is 10–100× higher than lightweight models, and context growth within a session adds further overhead. Users who benchmark lightweight models and assume linear scaling to a working session underestimate the cost of an extended flagship session.

**For LLM sessions,** the 12 web-search tool calls in the new 1-hour definition contribute more to total energy than might be expected: 12 × 0.5 Wh = 6 Wh from tool calls alone (flagship), which is comparable to the entire energy of a 10-message light conversation.

**For social media recommendation and ad-tech,** the 1.5× central overhead multiplier remains the most poorly-constrained component of the social feed calculation. No major platform discloses per-session AI inference energy. This uncertainty drives the enormous 51× span for 1-hour feed CO₂e.

**For the car,** the upstream water footprint (1.76 L central for 5 km) is often overlooked — roughly 4.7 L of freshwater per litre of gasoline refined.

**For food activities,** the dominant hidden cost is agricultural water and land use embedded in beef and coffee production. A hamburger's environmental cost is driven by livestock methane and land-use change — neither visible to the consumer at the point of purchase.

---

## Uncertainty and Limitations

### Confidence levels

| Confidence | Meaning | Activities |
|------------|---------|------------|
| **high** | 1.5× or smaller span; anchored to primary measurements | Car trip |
| **medium** | 3–8× span; methodology well-defined but parameters uncertain | LLM light 1h, image uploads, video upload, Netflix, hamburger, coffee, PS5 |
| **low** | 8–15× span; key component poorly measured | LLM flagship 1h, image gen, social feed 1h, food energy supply-chain |
| **very low** | >20× span; no direct measurements for key component | Video generation |

### Major limitations

**Video generation:** No direct energy measurement exists for commercial frontier models. All estimates derive from open-source proxies (Open-Sora 2.0) scaled by an assumed quality multiplier. The 53× CO₂e span reflects genuine ignorance, not parameter uncertainty.

**LLM flagship inference:** Extended reasoning compute is not publicly disclosed. The per-turn energy range (3–15 Wh/turn) is anchored by Jegham 2025 measurements for nano (0.42 Wh) and o3 (33+ Wh) endpoints; the context overhead factor (1.15–1.50×) adds further uncertainty at session scale. The 1-hour flagship CO₂e range (43–529 g) is 12× wide.

**LLM context overhead modeling:** The KV-cache memory bandwidth overhead assumption (1.1–1.3× for light; 1.15–1.50× for flagship) is an informed engineering estimate. Different serving systems (vLLM, TRT-LLM, custom serving) optimise differently; the actual overhead is serving-implementation-dependent and not publicly measured for commercial API endpoints.

**Grid water intensity:** Hydropower reservoir evaporation dominates the US grid-weighted average but has an extremely wide literature range. All three water scenarios are methodologically defensible; this makes freshwater figures for electricity-using activities highly sensitive to the hydro boundary choice.

**Social media ad-tech overhead:** The 1.5× central multiplier is anchored to public Meta infrastructure energy disclosures but cannot be verified at per-session granularity. The 51× span ratio for social feed 1-hour CO₂e is driven almost entirely by this multiplier combined with mobile vs. WiFi network energy uncertainty.

**Network energy extrapolation:** The Aslan 2018 halving rate applied to 2024 yields a theoretical minimum of ~0.003 kWh/GB. A practical floor of 0.015 kWh/GB is applied for WiFi. The Mytton 2024 critique applies: for streaming, the marginal energy per additional GB is lower than the average per-GB figure implies.

**Food energy supply-chain:** Primary energy demand (CED) for beef and coffee varies by allocation method and system boundary. Comparing food energy (Wh) directly with electrical energy (Wh) in digital activities requires care: both use the same unit but the nature of the energy differs.

### Scope exclusions

- Device manufacturing embodied carbon — excluded per scope
- Corporate overhead (employees, offices, business travel) — excluded
- LLM model training — included only as amortised share (~0.001 Wh/query; <1% of inference energy at scale)
- Fuel delivery and retail infrastructure for gasoline — excluded

---

## Audit Trail

Every number in `final_results.csv` is traceable:

1. `final_results.csv` row → intermediate value in `analysis.ipynb` Section 8
2. Intermediate value → `source_data.csv` rows (via `based_on_source_value_ids`)
3. `source_data.csv` row → primary source (title, author, year, DOI/URL, page/section, extracted text)
4. Non-source choices → `assumptions.csv` row (with rationale and uncertainty impact)

Reviewers can follow: chart bar → result row → notebook cell → source row → original citation.

Source quality breakdown: academic paper rows, official document rows, industry report rows, and engineering document rows — totalling 68 source data rows and 59 assumption rows across all 12 activities.
