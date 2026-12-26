# Resource Use Comparison: LLM Sessions, Image/Video Generation, Social Media, Driving, Streaming, Food, and Gaming

**Date:** 2026-03-23

**Status:** Complete for all 14 activities, generated from `analysis.ipynb` outputs. A review on 26 December 2026 found calculation and source problems that are not yet corrected in these numbers: [#7](https://github.com/mkel/resource-comparison/issues/7), [#8](https://github.com/mkel/resource-comparison/issues/8), [#9](https://github.com/mkel/resource-comparison/issues/9), [#10](https://github.com/mkel/resource-comparison/issues/10) and [#11](https://github.com/mkel/resource-comparison/issues/11).

**Data caveat:** Research and implementation were done by Claude Code. The data has not been independently verified by a human expert — take the numbers with a grain of salt. Contributions to data verification are welcome.

**Inputs:** `activities.csv`, `source_data.csv`, `assumptions.csv`

**Outputs:** `final_results.csv`, figures in `figures/`, website in `website/` for presentation.

---

## Objective

Estimate and compare three resource metrics — energy (Wh), CO₂e (g), and freshwater consumption (L) — for fourteen human activities spanning AI, social media, transportation, video streaming, food/beverage, and gaming. All estimates carry explicit low/central/high ranges and confidence levels.

Activities are defined at a session or event scale so they are broadly comparable in duration and user effort.

---

## The Fourteen Activities

| ID | Label | Functional Unit |
|----|-------|-----------------|
| `llm_light_medium_1h` | LLM chat, light/medium model — 1 h session | 1-hour session (60 messages, 12 web searches) |
| `llm_flagship_high_1h` | LLM chat, flagship + extended reasoning — 1 h session | 1-hour session (60 messages, 12 web searches) |
| `image_gen_2k` | AI image generation, 2K resolution | 1 image |
| `video_gen_5s_720p` | AI video generation, 5 s 720p | 1 clip |
| `social_upload_10images_2k_1y` | Social media — upload 10 images + 1-year storage/delivery | 10 images, 1 year |
| `social_upload_video_30s_720p_1y` | Social media — upload 30 s video + 1-year storage/delivery | 1 clip (30 s), 1 year |
| `social_feed_1h` | Social media feed scrolling — 1 h | 1-hour session |
| `gasoline_car_5km` | Gasoline car trip — 5 km | 5 km |
| `electric_car_5km` | Electric car trip — 5 km | 5 km |
| `netflix_movie_2h_wifi_50in_led` | Netflix 2-hour movie, WiFi + 50″ LED TV | 1 movie (2 h) |
| `hamburger_100g_beef_patty` | Hamburger with 100 g beef patty (no cheese) | 1 hamburger |
| `hamburger_100g_veggie_patty` | Hamburger with 100 g plant-based patty (no cheese) | 1 hamburger |
| `coffee_1l_black` | 1 litre of black drip coffee | 1 litre brewed |
| `ps5_multiplayer_2h_wifi_50in_led` | PS5 online multiplayer gaming, WiFi + 50″ LED TV | 1 session (2 h) |

---

## Scaling Methodology Note

Four activities were revised from shorter/smaller baselines to session-scale definitions. Before computing, linearity of scaling was explicitly assessed:

**LLM 1-hour sessions — non-linear.** A 60-message session involves growing context across turns. With KV-caching, only new tokens are prefilled per turn (keeping prefill cost roughly constant), but KV-cache memory bandwidth overhead grows with context depth, adding ~20–30% energy by end of session. Twelve web-search tool calls inject ~1,000 tokens each into context (vs 2 × 500 tokens in the old 10-message case), further expanding the context window. For flagship reasoning models, accumulated problem complexity at later turns may deepen reasoning chains non-linearly. The 1-hour estimate is therefore more than 6× (the naive proportional multiplier) a 10-message estimate. Method: for the light model, explicit per-turn energy × 30 turns × context-overhead factor + tool calls; for the flagship model, 10 short + 10 medium + 10 long prompts + tool calls.

**Social feed 1-hour — approximately linear.** User behaviour assumptions (playback fraction, skipped-video rate) are approximately stationary over a 1-hour session; per-session fixed overhead (app startup, first fetch) is small (<5% of data volume). The result is **≈6× the 10-minute estimate**, consistent with near-linear scaling. Network energy intensity is the largest uncertainty regardless of session length, followed by the ad-tech overhead multiplier.

**10-image upload — approximately linear.** Each image is a separate, independently processed upload. No batch-processing economies of scale apply. A small shared session overhead (0.05 Wh) is modelled explicitly but is negligible at the 10-image scale (~3% of total). Result is **≈10× the single-image estimate**.

**30-second video upload — approximately linear with explicit fixed-overhead modeling.** Transcoding and storage scale approximately linearly with duration. However, a fixed per-upload overhead (~1.5 Wh central: job setup, preview generation, moderation initiation, CDN registration) is now modelled separately from the duration-proportional transcoding cost. This overhead was implicitly bundled into per-second costs in the old 5-second case. At 30 seconds, the fixed component is ~8% of total. The result (**19.7 Wh central**) is ≈6× the 5-second estimate.

---

## Methodology Summary

### Scope

All estimates include:
- Direct device power consumption
- Backend compute (inference, transcoding, storage, CDN delivery)
- Data-centre overhead via PUE (central 1.15)
- Network transmission energy (WiFi/mobile 50/50 mix for social, central 0.025 kWh/GB; WiFi only for streaming/gaming, central 0.010 kWh/GB)
- For social media: recommendation engine and ad-tech overhead (1.3× multiplier, central)
- For LLMs: amortised training share (~1% of inference energy — negligible)
- For gasoline car: well-to-wheel (fuel upstream extraction, refining, transport + combustion)
- For electric car: wall-to-wheel (grid electricity including charging losses at 90% central efficiency)
- For food/beverage: full supply-chain (cultivation, processing, roasting, transport, packaging) plus cooking energy; freshwater from agricultural blue-water consumption
- For streaming/gaming: TV display power, home router marginal, platform CDN/backend

Excluded (by design): device manufacturing, corporate overhead, fuel retail infrastructure, food waste after serving.

### Metrics

- **Energy:** in Wh, but not on one basis. For the digital activities it is electricity as used; for the gasoline car it is WTW primary fuel energy; for the electric car it is wall electricity × grid primary energy factor (2.3 central); for food it is supply-chain primary energy plus cooking electricity. On a primary-energy basis the digital activities would be about 2.3× higher, so use CO₂e to compare across these groups.
- **CO₂e:** grams. Electricity activities use average grid CO₂ intensity (IEA 2024 global average 445 gCO₂e/kWh central). Gasoline car uses JRC WTW v5 emission factors.
- **Freshwater:** litres consumed (not withdrawn). Electricity activities use a grid-weighted average of technology-specific consumption factors (Meldrum 2013 × EIA 2023 US mix, without evaporation from hydropower reservoirs). Gasoline car uses upstream fuel-cycle water (Wu 2009).

### Electricity Grid Assumptions

| Scenario | CO₂ intensity | Water intensity |
|----------|--------------|-----------------|
| Low | 368 gCO₂e/kWh (US eGRID 2023) | 0.80 L/kWh (gas and renewables) |
| Central | 445 gCO₂e/kWh (IEA 2024 global) | 1.26 L/kWh (US mix, hydro evaporation excluded) |
| High | 550 gCO₂e/kWh (coal-heavy scenario) | 2.50 L/kWh (conservative cooling assumptions) |

---

## Results

### CO₂e (g CO₂e)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (1 h session) | 3.7 | **7.9** | 35.8 | medium |
| LLM flagship/reasoning (1 h session) | 88.8 | **122.9** | 659.9 | low |
| Image generation 2K | 0.97 | **2.57** | 9.68 | low |
| Video generation 5 s 720p | 28.9 | **64.9** | 356.7 | low |
| Upload 10 images 2K (1 yr) | 0.28 | **0.75** | 2.35 | medium |
| Upload video 30 s (1 yr) | 3.38 | **10.82** | 46.7 | medium |
| Feed scroll 1 h | 5.63 | **24.8** | 210.2 | low |
| Gasoline car 5 km | 841 | **996** | 1,227 | high |
| Electric car 5 km | 276 | **378** | 709 | medium |
| Netflix movie 2 h | 59.6 | **124.9** | 416.0 | medium |
| Hamburger 100 g beef patty | 3,127 | **6,157** | 8,200 | medium |
| Hamburger 100 g veggie patty | 277 | **537** | 900 | medium |
| Coffee 1 L black | 422 | **756** | 1,266 | medium |
| PS5 gaming 2 h | 115.1 | **210.7** | 423.2 | medium |

### Energy (Wh)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (1 h session) | 8.6 | **14.2** | 44.8 | medium |
| LLM flagship/reasoning (1 h session) | 204.9 | **220.2** | 824.9 | medium |
| Image generation 2K | 2.23 | **4.60** | 12.1 | low |
| Video generation 5 s 720p | 66.7 | **116.3** | 445.9 | low |
| Upload 10 images 2K (1 yr) | 0.70 | **1.53** | 3.75 | medium |
| Upload video 30 s (1 yr) | 7.75 | **19.7** | 67.8 | medium |
| Feed scroll 1 h | 14.3 | **47.7** | 273.0 | low |
| Gasoline car 5 km | 3,321 | **3,922** | 4,819 | high |
| Electric car 5 km | 1,350 | **1,955** | 3,607 | medium |
| Netflix movie 2 h | 161 | **278** | 749 | medium |
| Hamburger 100 g beef patty | 975 | **1,303** | 1,769 | low |
| Hamburger 100 g veggie patty | 492 | **803** | 1,092 | low |
| Coffee 1 L black | 754 | **1,163** | 1,787 | low |
| PS5 gaming 2 h | 311 | **468** | 757 | medium |

### Freshwater (L)

| Activity | Low | Central | High | Confidence |
|----------|----:|--------:|-----:|:----------:|
| LLM light/medium (1 h session) | 0.008 | **0.022** | 0.150 | low |
| LLM flagship/reasoning (1 h session) | 0.197 | **0.335** | 2.769 | low |
| Image generation 2K | 0.002 | **0.007** | 0.041 | low |
| Video generation 5 s 720p | 0.064 | **0.177** | 1.497 | low |
| Upload 10 images 2K (1 yr) | 0.001 | **0.002** | 0.009 | low |
| Upload video 30 s (1 yr) | 0.006 | **0.025** | 0.170 | low |
| Feed scroll 1 h | 0.011 | **0.060** | 0.683 | low |
| Gasoline car 5 km | 1.05 | **1.76** | 2.48 | medium |
| Electric car 5 km | 0.60 | **1.07** | 3.22 | medium |
| Netflix movie 2 h | 0.13 | **0.35** | 1.87 | low |
| Hamburger 100 g beef patty | 49.3 | **64.9** | 80.7 | medium |
| Hamburger 100 g veggie patty | 14.3 | **24.9** | 35.7 | medium |
| Coffee 1 L black | 3.6 | **9.6** | 16.4 | medium |
| PS5 gaming 2 h | 0.25 | **0.59** | 1.89 | low |

---

## Per-Activity Discussion

### LLM Light/Medium Chat — 1-Hour Session (7.9 g CO₂e central)

A 1-hour session with a lightweight model (GPT-4.1 nano class) — defined as 60 messages (30 user + 30 assistant turns) and 12 web-search tool calls — uses approximately 14.2 Wh and emits ~7.9 g CO₂e. This is more than 6× a 10-message session because context growth across 30 assistant turns adds KV-cache memory bandwidth overhead (~20% central), and 12 web-search tool calls inject substantially more context (~12,000 tokens total). The energy model scales from Jegham 2025 v6 nano calibration (0.207 Wh/short-prompt), adjusted for longer output per turn (400 vs 300 tokens) and the context overhead factor. Confidence is medium: the per-turn energy is anchored to a direct 2025 benchmark, but context overhead for API-served models depends on serving system implementation.

### LLM Flagship/Reasoning Chat — 1-Hour Session (122.9 g CO₂e central)

A 1-hour extended-reasoning session with a flagship model (o3 / Claude Sonnet 4 class) is estimated at ~220.2 Wh and 122.9 g CO₂e. This is ~16× a 1-hour light session. Context growth is modelled by the prompt mix — 10 short, 10 medium and 10 long prompts — so no separate context overhead factor is applied. The range remains wide (89–660 g CO₂e, ~7× span) because extended reasoning compute intensity is not publicly disclosed. Energy data is sourced from Jegham 2025 v6 (o3, o4-mini) and v1 (GPT-4.5), corroborated by URI GPT-5 estimates. A 1-hour flagship session is comparable to a 2-hour Netflix movie in CO₂e footprint and roughly half a 2-hour PS5 session. Energy confidence is medium (anchored to multiple 2025 benchmarks); CO₂e confidence is low due to the grid intensity multiplier widening the range.

### Image Generation 2K (2.57 g CO₂e central)

A single 2K AI image costs ~4.6 Wh and 2.57 g CO₂e. The base estimate uses open-source diffusion model benchmarks (Luccioni 2023, Hidden Cost 2025), with a 2.0× resolution scaling for 2K vs 1024px. Commercial generators are not directly measured; SDXL/FLUX.1 serve as proxies. The ~10× low-to-high range reflects resolution scaling uncertainty and the open-source/commercial gap.

### Video Generation 5 s 720p (64.9 g CO₂e central)

Video generation retains high uncertainty (~12× span for CO₂e, improved from the previous ~53× span). The central estimate of ~116.3 Wh and 64.9 g CO₂e derives from the API price: price ÷ assumed margin (3× central, 2–5× range) ÷ GPU-hour price × GPU power. No commercial frontier model discloses its compute requirements; an Open-Sora 2.0 estimate (~53 Wh) serves as a cross-check. Confidence has improved from very low to low.

### Social Upload — 10 Images 2K, 1 Year (0.75 g CO₂e central)

Uploading and storing 10 separate 2K images for one year costs approximately 1.53 Wh and 0.75 g CO₂e. Each image is processed independently through the same pipeline (upload transmission, 5 derivative versions, moderation, 3-region CDN storage). A small shared session overhead (0.05 Wh) accounts for the only sub-linear component — it is ~3% of total and does not materially affect results. Scaling from the single-image case is approximately linear (10×). Even at 10 images, the footprint is small compared to a single 1-hour LLM session.

### Social Upload — Video 30 s 720p, 1 Year (10.82 g CO₂e central)

A 30-second video upload and 1-year storage costs approximately 19.7 Wh and 10.82 g CO₂e. Upload network transmission, transcoding (fixed per-upload overhead + duration-proportional for 4 profiles × 30s), and storage (across 3 CDN regions) are the major components. The fixed per-upload overhead (~8% of total) is explicitly separated from duration-proportional costs.

### Social Media Feed Scroll, 1 Hour (24.8 g CO₂e central)

A 1-hour social feed session — defined as 54 minutes of video playback plus 180 skipped videos (0.90 GB total data) — uses approximately 47.7 Wh and 24.8 g CO₂e. Components: device power (~4%), network transmission (~47%), and data-centre delivery plus recommendation/ad-tech overhead (~49%). The result is ≈6× the 10-minute estimate, consistent with near-linear scaling. The ~37× span ratio (5.6–210 g CO₂e) comes mainly from the network energy intensity (8× range), the data-centre delivery share that is scaled from it, and the ad-tech multiplier (1.1–2.0×). A 1-hour social feed session has a CO₂e footprint about 3× a 1-hour light LLM session (~7.9 g), but with much wider uncertainty.

### Gasoline Car Trip, 5 km (996 g CO₂e central)

The gasoline car trip has ~5× the CO₂e of the largest digital activity (PS5 gaming) and over 1,000× that of the smallest: 996 g CO₂e and 3,922 Wh for 5 km. Well-characterised (confidence: high). The 1.5× span is tight relative to most activities.

### Electric Car Trip, 5 km (378 g CO₂e central)

A 5 km trip in a small battery electric vehicle (Hyundai Ioniq Electric class) draws ~0.85 kWh from the wall (including 90% charging efficiency), yielding 378 g CO₂e at global average grid intensity and 1,955 Wh primary energy. The electric car emits **62% less CO₂e** than the gasoline equivalent at central estimates, though the gap narrows on coal-heavy grids (709 vs 1,227 g CO₂e at high) and widens on cleaner grids. Primary energy is calculated via grid primary energy factor (2.3 central, derived from IEA 2024 global generation mix). Freshwater consumption (1.07 L central) is comparable to the gasoline car (1.76 L) — both dominated by upstream resource extraction. Confidence is medium: real-world EV consumption data is well-established, but grid mix sensitivity dominates the range.

### Netflix Movie, 2 h (124.9 g CO₂e central)

A 2-hour movie at 1080p: ~278 Wh and 124.9 g CO₂e. Display dominates (~72%), with network (~22%), router (~4%) and Netflix backend (~3%) as secondary. A 1-hour LLM flagship session (123 g CO₂e central) is now comparable to a 2-hour Netflix movie in expected CO₂e footprint, illustrating the compute intensity of reasoning-heavy AI.

### Hamburger, 100 g Beef Patty (6,157 g CO₂e central)

A single beef hamburger remains the most CO₂e-intensive activity in the comparison: 6,157 g CO₂e, driven almost entirely by beef production (Poore & Nemecek 2018: ~60 kg CO₂e/kg, giving ~6,000 g for the 100 g patty). The freshwater footprint (~64.9 L blue water) is also very large. Its CO₂e is ~6× that of the next activity, the gasoline car trip.

### Hamburger, 100 g Plant-Based Patty (537 g CO₂e central)

A plant-based hamburger (Beyond Burger / Impossible Burger class) using the same bun, vegetables, and condiments as the beef variant emits ~537 g CO₂e — **91% less** than the beef hamburger at central estimates. The patty CO₂e is anchored to the Beyond Burger 3.0 LCA (Blonk Consultants 2022: 3.8 kg CO₂e/kg) and cross-checked against Smetana 2023 meta-analysis of meat substitutes (~2.19 kg CO₂e/kg) and Poore & Nemecek tofu data. Energy (~803 Wh) is ~62% of beef (University of Michigan 2018 LCA: 54% of beef energy), reflecting that plant-based processing is energy-intensive despite the dramatic GHG reduction. Freshwater (~24.9 L) is ~62% less than beef, driven by lower irrigation requirements for soy/pea protein vs cattle feed. The range (277–900 g CO₂e, ~3.2× span) is moderate, with the low end representing efficient soy-based products and the high end reflecting heavily processed formulations. Confidence is medium.

### Coffee, 1 L Black Drip (756 g CO₂e central)

~756 g CO₂e and 9.6 L freshwater central. Coffee cultivation dominates (95% of CO₂e). The range is 3.0× (422–1,266 g), reflecting variation in origin and processing.

### PS5 Online Multiplayer Gaming, 2 h (210.7 g CO₂e central)

~468 Wh and 210.7 g CO₂e. Console power (~51%) and display (~43%) dominate. A 1-hour flagship LLM session (123 g CO₂e) is roughly half a 2-hour PS5 session in footprint, highlighting that intensive AI use is approaching the same ballpark as major consumer electronics use.

---

## Comparative Discussion

### Scale ordering (CO₂e, central estimates; bars not to scale)

```
Beef hamburger           ████████████████████████████████████████████████████  6,157 g
Gasoline car 5 km        ████████████████████████████████████  996 g
Coffee 1 L               ██████████████████████████████  756 g
Veggie hamburger         ████████████████  537 g
Electric car 5 km        ████████████  378 g
PS5 gaming 2 h           ████████  211 g
Netflix movie 2 h        █████  125 g
LLM flagship 1 h         █████  123 g
Video gen 5 s            ██  65 g
Feed scroll 1 h          █  25 g
Upload video 30 s 1yr    ▌  10.8 g
LLM light 1 h            ▎  7.9 g
Image gen 2K             ▎  2.6 g
Upload 10 images 1yr     ·  0.75 g
```

Every food activity and car trip has more CO₂e than any digital activity: from ~1.8× (electric car vs PS5 gaming) to several thousand times (beef hamburger vs image uploads). A single beef hamburger emits more CO₂e than approximately:
- 778 1-hour light LLM sessions
- 50 1-hour flagship LLM sessions
- 2,399 AI-generated 2K images
- 95 AI-generated 5 s videos (at central estimate)
- 248 1-hour social feed sessions
- 49 2-hour Netflix movies
- 6 gasoline car trips (5 km)
- 16 electric car trips (5 km)
- 11 veggie hamburgers

### Cross-category comparisons

**LLM vs. other digital activities:** A 1-hour flagship reasoning session (123 g CO₂e) is comparable to a 2-hour Netflix movie (125 g CO₂e) and roughly half a 2-hour PS5 gaming session (211 g CO₂e). This makes the compute intensity of frontier AI visible at a session scale that is comparable to familiar entertainment activities. The light model (7.9 g CO₂e per hour) is much cheaper — roughly a third of a 1-hour social feed session (24.8 g CO₂e).

**Social feed vs. LLM:** A 1-hour social feed session (24.8 g CO₂e) is ~3× more carbon-intensive than a 1-hour light LLM session (7.9 g CO₂e) at central estimates, but the ranges overlap substantially. The social feed uncertainty is larger (~37× span vs ~10× for light LLM) because network and data-centre energy per GB are poorly constrained.

**Gasoline vs. electric car:** The electric car (378 g CO₂e) emits 62% less than gasoline (996 g) at central estimates. On a coal-heavy grid (high scenario), the electric car still saves 42% (709 vs 1,227 g). The electric car's advantage narrows from 2.6× to 1.7× in the high scenario — both dominated by physical-world energy inputs rather than digital overhead.

**Beef vs. plant-based hamburger:** Switching from a beef patty (6,157 g CO₂e) to a plant-based patty (537 g CO₂e) reduces CO₂e by 91%, water by 62%, and energy by 38%. The veggie hamburger falls between the electric car (378 g) and coffee (756 g) in scale — still a high-impact food item, but an order of magnitude below beef.

**Upload activities at session scale:** Uploading 10 images (0.75 g CO₂e) or a 30-second video (10.82 g CO₂e) remains low relative to the consumption activities. Both are negligible relative to food or driving.

**Food vs. digital:** The beef hamburger (6,157 g CO₂e) exceeds a 1-hour flagship LLM session + a 2-hour Netflix movie + a 2-hour PS5 session combined (~459 g CO₂e) by more than 13×. Coffee (756 g CO₂e) exceeds a 1-hour flagship LLM session (123 g CO₂e) by more than 6×.

**Water footprint cross-category:** Food activities dominate water use. The beef hamburger (~65 L) uses 37× more blue water than driving 5 km (gasoline), and roughly 185× more than a 2-hour Netflix movie. The veggie hamburger (~25 L) is still the second-largest water user. All digital activities consume well under 4 L of freshwater.

### What dominates each activity

- **LLMs:** Server inference compute (>95%); network and device negligible. Context overhead and tool-call compute become significant at session scale.
- **Image generation:** Diffusion model inference compute (>95%).
- **Video generation:** Generative model inference compute (>99%). The assumed API margin dominates the range.
- **Social feed:** Network transmission (~47%) and data-centre delivery with recommendation/ad-tech (~49%) split roughly evenly; device is minor (~4%).
- **Social upload:** For images: network (~49%) and processing (~33%) are larger than storage (~15%), which scales linearly with number of images and retention period. For video: transcoding dominates (~69% central).
- **Gasoline car:** Fuel combustion (~87%); upstream extraction/refining adds 13–18%.
- **Electric car:** Grid electricity generation (~100%); charging losses (~10%) are included in wall energy. Grid carbon intensity is the dominant variable.
- **Netflix streaming:** TV display power (~72%); network transmission (~22%); Netflix backend (~3%).
- **Beef hamburger:** Beef production (~97% of CO₂e, ~85% of water); bun and cooking are minor.
- **Veggie hamburger:** Plant-based patty production (~71% of CO₂e); bun and other components (~17%); cooking energy (~12%).
- **Coffee:** Cultivation and roasting (~95% of CO₂e); brewing ~5%. Water similarly dominated by cultivation.
- **PS5 gaming:** Console power (~51%); display power (~43%); server backend (~3%); network data negligible.

### Hidden costs and where they matter most

**For flagship AI reasoning sessions,** the inference energy is ~16× that of the lightweight model, and context growth within a session adds further overhead. Users who benchmark lightweight models and assume linear scaling to a working session underestimate the cost of an extended flagship session.

**For LLM sessions,** the 12 web-search tool calls matter mostly for the light model: 12 × 0.2 Wh = 2.4 Wh, ~19% of its server energy. For the flagship model they are 12 × 0.5 Wh = 6 Wh, ~3%.

**For social media recommendation and ad-tech,** the 1.3× central overhead multiplier cannot be checked: no major platform discloses per-session AI inference energy. It adds to the large span for 1-hour feed CO₂e.

**For the gasoline car,** the upstream water footprint (1.76 L central for 5 km) is often overlooked — roughly 4.7 L of freshwater per litre of gasoline refined.

**For the electric car,** grid carbon intensity determines whether the EV advantage is dramatic (clean grid) or modest (coal-heavy grid). The 62% CO₂e saving at central assumes global average grid; on a 100% renewable grid, the saving would exceed 95%.

**For food activities,** the dominant hidden cost is agricultural water and land use embedded in beef and coffee production. A beef hamburger's environmental cost is driven by livestock methane and land-use change — neither visible to the consumer at the point of purchase. Even the plant-based alternative carries significant supply-chain energy from processing and extrusion.

---

## Uncertainty and Limitations

### Confidence levels

| Confidence | Meaning | Activities |
|------------|---------|------------|
| **high** | 1.5× or smaller span; anchored to primary measurements | Gasoline car trip |
| **medium** | mostly 3–8× span; methodology well-defined but parameters uncertain | LLM light 1h, LLM flagship 1h (energy), image uploads, video upload, electric car, Netflix, beef hamburger, veggie hamburger, coffee, PS5 |
| **low** | mostly 8–40× span; key component poorly measured | LLM flagship 1h (CO₂e), image gen, video gen, social feed 1h, food energy supply-chain |

### Major limitations

**Video generation:** No direct energy measurement exists for commercial frontier models. All estimates derive from API prices and an assumed margin. The ~12× CO₂e span reflects genuine ignorance, not parameter uncertainty.

**LLM flagship inference:** Extended reasoning compute is not publicly disclosed. The per-prompt energy is taken from the Jegham 2025 estimates for o4-mini, o3 (1.2–12.2 Wh) and GPT-4.5, corroborated by URI GPT-5 estimates. The 1-hour flagship CO₂e range (89–660 g) is ~7× wide.

**LLM context overhead modeling:** The KV-cache memory bandwidth overhead assumption for the light model (1.1–1.3×) is an informed engineering estimate. Different serving systems (vLLM, TRT-LLM, custom serving) optimise differently; the actual overhead is serving-implementation-dependent and not publicly measured for commercial API endpoints.

**Grid water intensity:** Evaporation from hydropower reservoirs is excluded in all three scenarios, following Meldrum 2013, because its literature range is extremely wide (0–68 L/kWh). Including it at the Macknick 2012 median would raise the central value from 1.26 to about 2.2 L/kWh.

**Social media ad-tech overhead:** The 1.3× central multiplier is an order-of-magnitude choice and cannot be verified at per-session granularity. It contributes to the ~37× span ratio for social feed 1-hour CO₂e, next to the network energy uncertainty.

**Network energy extrapolation:** The Aslan 2018 halving rate applied to 2024 yields a theoretical minimum of ~0.003 kWh/GB. A slower improvement is assumed: 0.010 kWh/GB for WiFi and 0.040 for mobile (central). The Mytton 2024 critique applies: for streaming, the marginal energy per additional GB is lower than the average per-GB figure implies.

**Food energy supply-chain:** Primary energy demand (CED) for beef and coffee varies by allocation method and system boundary. Comparing food energy (Wh) directly with electrical energy (Wh) in digital activities requires care: both use the same unit but the nature of the energy differs.

**Electric car grid sensitivity:** The EV result is highly sensitive to grid carbon intensity. At 445 gCO₂e/kWh (global average), the EV saves 62% vs gasoline. At ~50 gCO₂e/kWh (Nordic/French grids), savings exceed 95%. At 900+ gCO₂e/kWh (old coal grids), the advantage shrinks substantially. The analysis uses global average for consistency with other activities.

**Plant-based burger LCA data:** The Beyond Burger 3.0 LCA (Blonk Consultants 2022) was commissioned by Beyond Meat. Cross-checked against independent academic sources (Smetana 2023, Poore & Nemecek 2018 tofu data) which confirm the order of magnitude.

### Scope exclusions

- Device manufacturing embodied carbon — excluded per scope
- Corporate overhead (employees, offices, business travel) — excluded
- LLM model training — included only as amortised share (~0.001 Wh/query; <1% of inference energy at scale)
- Fuel delivery and retail infrastructure for gasoline — excluded
- Battery manufacturing embodied carbon for electric car — excluded per scope

---

## Audit Trail

Every number in `final_results.csv` is traceable:

1. `final_results.csv` row → intermediate value in `analysis.ipynb` Section 8
2. Intermediate value → `source_data.csv` rows (via `based_on_source_value_ids`)
3. `source_data.csv` row → primary source (title, author, year, DOI/URL, page/section, extracted text)
4. Non-source choices → `assumptions.csv` row (with rationale and uncertainty impact)

Reviewers can follow: chart bar → result row → notebook cell → source row → original citation.

Source quality breakdown: academic paper rows, official document rows, industry report rows, and engineering document rows — totalling 104 source data rows and 77 assumption rows across all 14 activities.
