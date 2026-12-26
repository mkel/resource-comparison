# Source Collection Plan

This document identifies the best available sources for each major topic area required by the analysis. It is the output of Step 4 of the work plan. Sources listed here should be turned into rows in `source_data.csv` as values are extracted.

Searched and verified: 2026-03-20. Sources confirmed to exist via direct web search.

---

## Topic A: Average Electricity CO2e Intensity

### Why this matters

Every electricity-consuming activity (LLM inference, image generation, data center operation, network equipment, device use) must be converted from kWh to gCO2e. A single defensible global average — or a US-specific value — is needed as the primary conversion factor, with regional variants for sensitivity.

### Recommended sources

#### A1. IEA Emissions Factors 2024 database
- **Full name:** Emissions Factors 2024 — IEA Data Product
- **Author/org:** International Energy Agency
- **Year:** 2024 (annual release; 2024 edition covers 2022 actuals)
- **What it provides:** Country- and global-level CO2 emission factors for electricity generation in gCO2/kWh. The 2024 edition reports a global average of approximately 445 gCO2/kWh. Methodology documentation published separately as PDF.
- **Locator:** https://www.iea.org/data-and-statistics/data-product/emissions-factors-2024 ; methodology: https://iea.blob.core.windows.net/assets/884cd44a-3a59-4359-9bc4-d5c5fb3cc66c/IEA_Methodology_Emission_Factors.pdf
- **Quality tier:** `official_doc`
- **Why best:** Authoritative intergovernmental source with transparent methodology, consistent coverage across countries, annual updates. The IEA figures are among the most widely cited in LCA work.
- **Limitations:** Generation-side only (does not include transmission/distribution losses). The 2024 edition reflects 2022 generation data; lags by ~2 years. Country-average masks intra-national grid variation.

#### A2. US EPA eGRID 2023
- **Full name:** Emissions & Generation Resource Integrated Database (eGRID) 2023
- **Author/org:** US Environmental Protection Agency
- **Year:** 2025 release (2023 data year)
- **What it provides:** US national-average CO2 output rate: approximately 386 gCO2/kWh (823 lbs CO2/MWh) for 2022 data; updated 2023 figure approximately 368 gCO2/kWh (810 lbs CO2/MWh). Also provides subregional breakdowns, heat rates, and generation mix.
- **Locator:** https://www.epa.gov/egrid ; technical guide: https://www.epa.gov/system/files/documents/2025-01/egrid2023_technical_guide.pdf
- **Quality tier:** `official_doc`
- **Why best:** Most authoritative US-specific source; plant-level data aggregated; covers near-total US generation. Used widely in US LCA and carbon accounting.
- **Limitations:** US only. Includes electricity losses in the delivered-electricity rate (1,405 lbs CO2/MWh), which requires care when combining with network/device energy.

#### A3. Our World in Data — Lifecycle carbon intensity of electricity
- **Full name:** Lifecycle carbon intensity of electricity (chart, sourced from Ember and IPCC AR6)
- **Author/org:** Our World in Data / Ember
- **Year:** Updated annually (2024 data available)
- **What it provides:** Country-level and global lifecycle CO2 intensity in gCO2eq/kWh. Includes upstream emissions (mining, manufacturing) not in IEA generation-only figures. Useful for confirming global average and cross-checking IEA.
- **Locator:** https://ourworldindata.org/grapher/carbon-intensity-electricity
- **Quality tier:** `industry_report` (secondary aggregation of primary sources)
- **Why best:** Freely accessible, visual comparison tool; underlying data is Ember and IPCC AR6 Annex III. Good cross-check.
- **Limitations:** Secondary aggregation; not a primary data source. Should be used only to validate A1/A2 figures.

### Working values to extract for `source_data.csv`
- Global average generation-side CO2 intensity (gCO2/kWh), IEA 2024
- US average generation-side CO2 intensity (gCO2/kWh), eGRID 2023
- Global average for uncertainty range construction

---

## Topic B: Average Electricity Freshwater Consumption

### Why this matters

The water footprint of all electricity-using activities passes through the water intensity of the grid. This is the multiplier applied to device and server energy to produce freshwater consumption estimates.

### Recommended sources

#### B1. Macknick et al. 2012 — NREL operational water factors
- **Full name:** "Operational Water Consumption and Withdrawal Factors for Electricity Generating Technologies: A Review of Existing Literature"
- **Authors:** Macknick, J., Newmark, R., Heath, G., Hallett, K.
- **Year:** 2012 (published in Environmental Research Letters; NREL technical report NREL/TP-6A20-50900, 2011)
- **What it provides:** Per-technology operational water withdrawal and consumption factors (gal/MWh and L/kWh) for coal, gas CC, gas CT, nuclear, solar PV, solar CSP, wind, geothermal, biomass, hydropower. Provides median and range. The most-cited harmonized US dataset for this parameter.
- **Locator:** https://iopscience.iop.org/article/10.1088/1748-9326/7/4/045802 ; NREL preprint: https://docs.nrel.gov/docs/fy11osti/50900.pdf
- **Quality tier:** `academic_paper`
- **Why best:** Peer-reviewed, harmonized review of primary literature. Widely used as the reference dataset for US grid water intensity in LCA. Covers all major generation technologies with uncertainty ranges.
- **Limitations:** US-focused operational data. Does not include upstream fuel-cycle water. Now 12+ years old; technology mix has shifted. Does not cover global mix directly.

#### B2. Meldrum et al. 2013 — NREL lifecycle water use
- **Full name:** "Life Cycle Water Use for Electricity Generation: A Review and Harmonization of Literature Estimates"
- **Authors:** Meldrum, J., Nettles-Anderson, S., Heath, G., Macknick, J.
- **Year:** 2013 (Environmental Research Letters, Vol. 8, No. 1, doi: 10.1088/1748-9326/8/1/015031)
- **What it provides:** Lifecycle (not just operational) water withdrawal and consumption per technology in L/kWh. Extends Macknick 2012 to include manufacturing and fuel-cycle stages. Useful for grid-mix weighted average.
- **Locator:** https://iopscience.iop.org/article/10.1088/1748-9326/8/1/015031 ; NREL: https://research-hub.nrel.gov/en/publications/life-cycle-water-use-for-electricity-generation-a-review-and-harm-4
- **Quality tier:** `academic_paper`
- **Why best:** Most comprehensive lifecycle treatment of water intensity for electricity; harmonizes hundreds of primary literature estimates; provides median and IQR by technology.
- **Limitations:** US-centric. Lifecycle boundaries vary by technology in underlying literature. Hydropower ranges are extremely wide (0.2–245 L/kWh), dominating mixed-grid calculations.

#### B3. IEA — Global water consumption in the energy sector
- **Full name:** IEA data charts — global water consumption in the energy sector by fuel and power generation type
- **Author/org:** International Energy Agency
- **Year:** 2021 (Stated Policies Scenario); updated in World Energy Outlook editions
- **What it provides:** Global and regional water consumption by generation type in billion m³/year; can be divided by TWh to derive L/kWh. Also provides scenario projections.
- **Locator:** https://www.iea.org/data-and-statistics/charts/global-water-consumption-in-the-energy-sector-by-fuel-and-power-generation-type-in-the-stated-policies-scenario-2021-and-2030
- **Quality tier:** `official_doc`
- **Why best:** Global scope (unlike NREL's US focus). IEA methodology is transparent. Allows construction of a global-mix weighted water intensity.
- **Limitations:** Aggregate charts rather than per-kWh technology factors. Requires manual derivation of a per-kWh global average.

### Working values to extract
- Per-technology water consumption factors (L/kWh), with low/central/high — Macknick 2012
- Grid-mix weighted global average (L/kWh) derived from IEA energy mix × technology factors
- US grid average for comparison

---

## Topic C: Network Energy and Data Transfer Intensity

### Why this matters

Data transfer is a major component of social media upload and consumption, LLM API calls, and video streaming. The energy per GB of data transferred must be estimated for Wi-Fi, mobile, and backbone segments.

### Recommended sources

#### C1. Aslan et al. 2018 — Electricity Intensity of Internet Data Transmission
- **Full name:** "Electricity Intensity of Internet Data Transmission: Untangling the Estimates"
- **Authors:** Aslan, J., Mayers, K., Koomey, J., France, C.
- **Year:** 2018 (Journal of Industrial Ecology, doi: 10.1111/jiec.12630; initial preprint 2017)
- **What it provides:** Systematic review of network energy intensity estimates from 0.0064 to 136 kWh/GB. Explains the large range via differences in system boundaries and vintage. Derives a best estimate of 0.06 kWh/GB for fixed-network access in 2015, declining ~50% every two years. Provides separate fixed vs. mobile estimates.
- **Locator:** https://onlinelibrary.wiley.com/doi/10.1111/jiec.12630 ; PDF: https://fepropaz.com/wp-content/uploads/2019/10/aslan2017.pdf
- **Quality tier:** `academic_paper`
- **Why best:** The most cited methodological reconciliation paper in this space. Explains all prior estimates and provides a defensible method for extrapolating to the analysis year.
- **Limitations:** Does not cover mobile networks fully. Fixed-network focus. Pre-5G. Requires extrapolation to 2024/2025 using the stated learning rate.

#### C2. Malmodin and Lundén 2018 — ICT Sector Energy and Carbon Footprint
- **Full name:** "The Energy and Carbon Footprint of the Global ICT and E&M Sectors 2010–2015"
- **Authors:** Malmodin, J., Lundén, D.
- **Year:** 2018 (Sustainability, Vol. 10, No. 9, doi: 10.3390/su10093027)
- **What it provides:** Bottom-up energy and carbon footprint of global ICT sector. Includes per-GB energy for fixed broadband (0.08 kWh/GB) and 3G mobile (2.9 kWh/GB) for 2010. Covers network equipment, data centers, user devices. Total ICT sector energy ~1,000 TWh/year for 2015.
- **Locator:** https://www.mdpi.com/2071-1050/10/9/3027
- **Quality tier:** `academic_paper`
- **Why best:** One of the most comprehensive bottom-up ICT lifecycle assessments. Primary data from ~100 major manufacturers/operators. Provides mobile vs. fixed breakdown critical for this analysis.
- **Limitations:** 2010–2015 data; technology has improved significantly since. Mobile values reflect 3G/4G, not 5G. Global averages may not apply to high-efficiency modern deployments.

#### C3. Mytton 2024 — Network energy power model approach
- **Full name:** "Network energy use not directly proportional to data volume: The power model approach for more reliable network energy consumption calculations"
- **Authors:** Mytton, D.
- **Year:** 2024 (Journal of Industrial Ecology, doi: 10.1111/jiec.13512)
- **What it provides:** Argues that per-GB intensity metrics are unreliable because network power is largely fixed regardless of data volume. Proposes a power-model approach. Provides updated estimates and critiques of kWh/GB methods.
- **Locator:** https://onlinelibrary.wiley.com/doi/10.1111/jiec.13512
- **Quality tier:** `academic_paper`
- **Why best:** Most recent methodological update in this literature. Important caveat for using per-GB figures: they systematically overstate marginal energy of additional data. Useful for bounding uncertainty.
- **Limitations:** Does not provide simple replacement per-GB figures; instead argues against the approach. Requires methodological judgment about how to treat it.

### Working values to extract
- Fixed network energy per GB (kWh/GB), Aslan 2018, for 2015 and extrapolated to 2024
- Mobile network energy per GB (kWh/GB), Malmodin 2018 (3G/4G baseline)
- Wi-Fi home router energy per GB: derived from Aslan's access-network component
- Backbone/core network: Aslan 2018 backbone component

---

## Topic D: User-Device Marginal Power for Phone Activities

### Why this matters

Activities 5, 6, 7 (social media upload, storage, feed scrolling) involve a user on a smartphone. Device power during the activity contributes to total energy. Marginal power (above idle) is the correct measure.

### Recommended sources

#### D1. Carroll and Heiser 2010 — Power Consumption in a Smartphone
- **Full name:** "An Analysis of Power Consumption in a Smartphone"
- **Authors:** Carroll, A., Heiser, G.
- **Year:** 2010 (USENIX Annual Technical Conference, ATC '10)
- **What it provides:** Component-level power breakdown of a smartphone: WiFi at ~65 mW, display at 7.8–414 mW (min–max), GPRS radio at ~429 mW, CPU at variable load. Measured on HTC Dream (Android). Provides incremental power for specific subsystems.
- **Locator:** https://www.usenix.org/legacy/event/atc10/tech/full_papers/Carroll.pdf ; ACL record: https://dl.acm.org/doi/10.5555/1855840.1855861
- **Quality tier:** `academic_paper`
- **Why best:** Foundational reference for smartphone component power. Provides the component-level granularity needed to estimate marginal power for specific activities (scrolling, video playback, data transfer separately). Widely cited as baseline.
- **Limitations:** Hardware from 2010 (HTC Dream). Modern SoCs are significantly more efficient and have different component power ratios. Requires scaling to current devices.

#### D2. Greenspector 2023 — Social Networking Applications Environmental Footprint
- **Full name:** "What is the Environmental Footprint of Social Networking Applications? 2023 Edition"
- **Author/org:** Greenspector
- **Year:** 2023
- **What it provides:** Measured energy consumption (mAh/min and mWh/min) of 10 major social media apps (Facebook, Instagram, TikTok, YouTube, Twitter/X, LinkedIn, Pinterest, Reddit, Snapchat, Twitch) on Samsung S10 smartphone during realistic feed-scrolling scenarios. Dark mode vs light mode comparison.
- **Locator:** https://greenspector.com/en/what-is-the-environmental-footprint-of-social-networking-applications-2023/
- **Quality tier:** `industry_report`
- **Why best:** Only available directly measured, app-level, per-minute energy data for social media scrolling on a modern smartphone. Provides the exact scenario (feed browsing) needed for Activity 7.
- **Limitations:** Not peer-reviewed. Single device (Samsung S10 AMOLED). Methodology details are partial. 2023 apps on 2019 hardware. App behavior changes over time.

#### D3. IEA commentary — Carbon footprint of streaming video (2020)
- **Full name:** "The Carbon Footprint of Streaming Video: Fact-Checking the Headlines"
- **Author/org:** International Energy Agency
- **Year:** 2020
- **What it provides:** Device energy breakdown for streaming video. Viewing devices account for ~72% of end-to-end streaming energy. Estimates device power for video playback scenarios. Useful for cross-checking device energy contribution.
- **Locator:** https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines
- **Quality tier:** `official_doc`
- **Why best:** Authoritative fact-check of widely cited (but erroneous) Shift Project figures. Provides calibrated component breakdown and device-energy estimates. Directly applicable to Activity 7.
- **Limitations:** Not activity-specific to social media feed. Covers video streaming more broadly. Figures are for 2019 context.

### Working values to extract
- Phone power during video playback (mW or Wh/min) — Greenspector 2023
- Phone power during Wi-Fi browsing (mW) — Carroll & Heiser 2010
- Phone power during mobile video streaming (mW) — IEA 2020 cross-check
- Display power contribution (mW) at typical brightness

---

## Topic E: LLM Inference Energy per Token

### Why this matters

Activities 1 and 2 (LLM conversations, lightweight vs. flagship) hinge on energy per output token and per input token, differentiating model classes. This is the most data-sparse topic — very few providers disclose hardware-level inference metrics.

### Recommended sources

#### E1. Luccioni et al. 2023 — Power Hungry Processing (FAccT 2024)
- **Full name:** "Power Hungry Processing: Watts Driving the Cost of AI Deployment?"
- **Authors:** Luccioni, A.S., Jernite, Y., Strubell, E.
- **Year:** 2023 (arXiv preprint Nov 2023; published ACM FAccT 2024, doi: 10.1145/3630106.3658542)
- **What it provides:** Direct hardware measurements of energy per 1,000 inferences across multiple AI tasks (text generation, image generation, classification). Text generation median: ~0.042 kWh/1,000 inferences; image generation: up to 11.49 kWh/1,000 images. Covers models of different sizes. Converts to per-token figures.
- **Locator:** https://arxiv.org/abs/2311.16863 ; ACM: https://dl.acm.org/doi/10.1145/3630106.3658542
- **Quality tier:** `academic_paper`
- **Why best:** Peer-reviewed, direct empirical measurement methodology. First systematic cross-task, cross-model comparison. Provides the per-task energy figures needed for both LLM and image generation activities.
- **Limitations:** Measured on specific hardware (single-GPU setups); production inference infrastructure uses different batching and utilization patterns. Does not cover reasoning models or frontier-class GPT-4/Claude-3 scale directly.

#### E2. Patterson et al. 2021 — Carbon Emissions and Large Neural Network Training
- **Full name:** "Carbon Emissions and Large Neural Network Training"
- **Authors:** Patterson, D., Gonzalez, J., Le, Q., Liang, C., Munguia, L.M., Rothchild, D., So, D., Texier, M., Dean, J.
- **Year:** 2021 (arXiv:2104.10350; Google Research)
- **What it provides:** Training energy and CO2e for GPT-3, T5, Megatron, GShard, Switch Transformer. Shows training vs. inference ratio for Google's ML workloads (60% inference, 40% training). Provides framework for amortizing training cost per query.
- **Locator:** https://arxiv.org/abs/2104.10350
- **Quality tier:** `academic_paper`
- **Why best:** Seminal paper from Google that established the methodological framework for training/inference cost analysis. The training-to-inference ratio and query-amortization approach used here is the field standard.
- **Limitations:** Training figures only, not per-query inference energy. Internal Google data not fully reproducible externally. Now somewhat dated given rapid model evolution.

#### E3. Jegham et al. 2025 — How Hungry is AI? Benchmarking LLM Inference
- **Full name:** "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference"
- **Authors:** Jegham, I., Abdelatti, M., et al.
- **Year:** 2025 (arXiv:2505.09598, submitted May 2025)
- **What it provides:** Infrastructure-aware benchmarking of 30 commercial LLM models via API. Reports Wh per prompt for short and long queries. GPT-4.1 nano: 0.207 Wh/short prompt; o3: 12.2 Wh/long prompt (v6, November 2025; v1 had higher values). Includes water and carbon equivalents. Cross-efficiency analysis using DEA.
- **Locator:** https://arxiv.org/abs/2505.09598
- **Quality tier:** `academic_paper`
- **Why best:** Most current (2025) benchmarking of commercial models including both lightweight and frontier classes, directly mapping to Activities 1 and 2. Provides both energy and water per query. Covers models comparable to the activity definitions.
- **Limitations:** Uses API-based inference; does not directly measure hardware power. Infers hardware configuration from public information. Preprint; not yet peer-reviewed at time of writing.

#### E4. TokenPowerBench 2024 — Benchmarking Power Consumption of LLM Inference
- **Full name:** "TokenPowerBench: Benchmarking the Power Consumption of LLM Inference"
- **Authors:** (multiple, Arxiv:2512.03024)
- **Year:** 2024 (arXiv:2512.03024)
- **What it provides:** Direct GPU power measurement during prefill and decode phases for open-source models on H100 GPUs. Reports energy per token (J/token) for LLaMA-3 and other models across inference engines (vLLM, TensorRT-LLM, DeepSpeed). LLaMA-3-70B: ~0.39 J/token under high load.
- **Locator:** https://arxiv.org/html/2512.03024v1
- **Quality tier:** `academic_paper`
- **Why best:** Direct hardware measurement (not API-based) on H100 GPUs with multiple inference engines. Provides the server-side Joules/token figure needed to convert token counts to energy. Most technically rigorous available source.
- **Limitations:** Open-source models only (not GPT-4/Claude). Need to extrapolate to proprietary model scales. Measured under specific load conditions.

#### E5. Luccioni et al. 2022 — Estimating the Carbon Footprint of BLOOM
- **Full name:** "Estimating the Carbon Footprint of BLOOM, a 176B Parameter Language Model"
- **Authors:** Luccioni, A.S., Viguier, S., Ligozat, A.L.
- **Year:** 2022 (arXiv:2211.02001; published JMLR 2023)
- **What it provides:** Full lifecycle carbon accounting for BLOOM (176B parameters): training ~25–51 tCO2e; inference API deployment energy breakdown (75% idle memory, 25% active compute); embodied carbon estimate. Provides per-query inference energy during active deployment.
- **Locator:** https://arxiv.org/abs/2211.02001 ; JMLR: https://jmlr.org/papers/v24/23-0069.html
- **Quality tier:** `academic_paper`
- **Why best:** First comprehensive lifecycle carbon paper for a large LLM with full transparency (open model). Provides the inference energy decomposition and embodied carbon methodology that subsequent work builds on.
- **Limitations:** BLOOM is an open model with specific hardware (Jean Zay supercomputer). Inference figures reflect a specific deployment (always-on API). Not directly comparable to optimized production inference.

### Working values to extract
- Energy per 1,000 output tokens (kWh), text generation, lightweight model class — Luccioni 2023
- Energy per 1,000 output tokens (kWh), text generation, frontier model class — Jegham 2025 / TokenPowerBench 2024
- Energy per token (J/token), H100 GPU, 70B model — TokenPowerBench 2024
- Training/inference split ratio — Patterson 2021

---

## Topic F: Image Generation Energy and Compute

### Why this matters

Activity 3 is generating one 2K image. Image generation via diffusion models is orders of magnitude more energy intensive than text generation. Direct measurement data exists.

### Recommended sources

#### F1. Luccioni et al. 2023 — Power Hungry Processing (same paper as E1)
- **What it provides (image-specific):** Image generation energy: ~1.35 kWh/1,000 images (median); range 0.06–11.49 kWh/1,000 images across models. At 1,000 inferences, the least efficient model uses 11.49 kWh (~11.5 Wh/image = 522 smartphone charges/image). The most efficient text-to-image model: ~0.06 kWh/1,000 = 0.06 Wh/image.
- **Quality tier:** `academic_paper`
- **Notes:** Best available peer-reviewed source for image generation energy. Median ~1.35 Wh/image over all tested image models.

#### F2. "The Hidden Cost of an Image" 2025 — arxiv:2506.17016
- **Full name:** "The Hidden Cost of an Image: Quantifying the Energy Consumption of AI Image Generation"
- **Year:** 2025 (arXiv:2506.17016)
- **What it provides:** Energy per image for Stable Diffusion, SDXL, FLUX.1, and other models at multiple resolutions. Resolution dependence: 0.051 Wh at 512×512 to 3.58 Wh at 1024×1024 per image for SD-family. The values 2.88 (SDXL) and 1.50 (FLUX.1) in Table 2 are ratios of 1024×1024 to 512×512, not energies (see issue #7). Tests on specific GPU hardware.
- **Locator:** https://arxiv.org/html/2506.17016v1
- **Quality tier:** `academic_paper`
- **Why best:** Most current (2025) direct measurement study with resolution-specific figures. Covers FLUX models which are most comparable to current Gemini/Imagen 3 class. Provides the 2K resolution range needed for Activity 3.
- **Limitations:** Preprint. Open-source models; proprietary model inference (Google Imagen, Midjourney) is not measured. Extrapolation to commercial APIs required.

### Working values to extract
- Energy per image at 1024×1024 px (Wh/image), SDXL class — Hidden Cost paper 2025
- Energy per image at 2048×2048 px or extrapolated to 2K — scaling from above
- Energy per image range (low/central/high) across model types — Luccioni 2023 range

---

## Topic G: Video Generation Energy and Compute

### Why this matters

Activity 4 is generating one 5-second 720p video. Video diffusion models are the most compute-intensive tasks in this analysis by a large margin. Very limited direct measurement data exists; most estimates require inference from compute cost and GPU power.

### Recommended sources

#### G1. Open-Sora 2.0 technical report 2025
- **Full name:** "Open-Sora 2.0: Training a Commercial-Level Video Generation Model in $200k"
- **Year:** 2025 (arXiv:2503.09642)
- **What it provides:** Open-source video generation model. Training: ~35,000 H100 GPU hours total. Inference compute: 708 × 10^15 FLOPS per video (250 diffusion steps). H100 throughput: ~5 minutes of video per GPU per hour → ~12 minutes H100 time per 1 minute of generated video. At 350W TDP, ~0.7 Wh per minute of video generated.
- **Locator:** https://arxiv.org/html/2503.09642v1
- **Quality tier:** `academic_paper`
- **Why best:** Only open-source video generation model with fully disclosed compute figures. Provides the FLOPs estimate needed to compute GPU-hours per video and therefore energy per video. All architecture and training details public.
- **Limitations:** Open-Sora is a smaller/cheaper model than Veo 3.1 or Sora 2. Commercial models of Activity 4's class likely require 5–20× more compute per video. Requires upward scaling assumption.

#### G2. Factorial Funds — Under the Hood: How OpenAI's Sora Works
- **Full name:** "Under the Hood: How OpenAI's Sora Model Works" (technical analysis)
- **Author/org:** Factorial Funds
- **Year:** 2024
- **What it provides:** Engineering analysis of Sora's architecture. Key figure: Sora generates approximately 5 minutes of video per H100 per hour (for lower quality). For a 10-second clip: ~2 minutes H100 time. At 350W H100 TDP and 65–70% utilization, ~2.0 Wh for a 10s clip at base quality.
- **Locator:** https://www.factorialfunds.com/blog/under-the-hood-how-openai-s-sora-model-works
- **Quality tier:** `industry_report`
- **Why best:** Provides the only engineering-grounded estimate of H100-hours per generated video for a commercial Sora-class model. Widely cited in this domain.
- **Limitations:** Secondary analysis, not primary disclosure. Sora's actual hardware configuration and inference optimizations are not public. May underestimate for high-quality 1080p+ generation.

#### G3. Introl Blog — Video Generation AI Infrastructure 2025
- **Full name:** "Video Generation AI Infrastructure: Building for Sora-Scale Models"
- **Author/org:** Introl (engineering infrastructure blog)
- **Year:** 2025
- **What it provides:** Infrastructure analysis of video generation requirements. Key figure: DiT-XL (675M params) requires similar inference compute as LLaMA-2 70B. 5-second 720p video requires processing 80,000+ tokens; attention operations consume 85%+ of inference time. $0.02–0.06 per 5-second 720p generation at $3/hr H100 rates (implying ~0.02–0.06 GPU-hours or 7–21 Wh).
- **Locator:** https://introl.com/blog/video-generation-ai-infrastructure-sora-scale-models-guide-2025
- **Quality tier:** `industry_report`
- **Why best:** Provides cost-derived energy range for 5-second 720p video (the exact Activity 4 specification). Cross-check against Open-Sora compute figure.
- **Limitations:** Not a primary technical disclosure. Cost-to-energy conversion depends on assumed H100 pricing and utilization rate. Engineering blog without peer review.

### Working values to extract
- H100 GPU-hours per 5-second 720p video (low/central/high) — Factorial/Open-Sora/Introl triangulation
- Wh per 5-second 720p video (derived: GPU-hours × H100 TDP × utilization)
- Training FLOPs for reference model class (for training-share allocation)

---

## Topic H: Social Media Upload, Storage, Transcoding, Analytics, Recommendation, and Ad-Tech Overhead

### Why this matters

Activities 5 and 6 (upload + 1-year storage of image/video) and Activity 7 (feed consumption) require data center energy for: initial upload processing, transcoding to multiple formats, CDN replication, object storage, metadata indexing, analytics pipelines, recommendation system inference, and ad-tech serving. These overheads are poorly disclosed.

### Recommended sources

#### H1. IEA commentary — Carbon footprint of streaming video (2020) [repeated from D3]
- **What it provides (data center specific):** Data centers account for ~5% of streaming energy end-to-end; viewing devices 72%; data transmission 23%. Estimates 0.055 kWh/GB for data centers and 0.059 kWh/GB for networks in streaming context.
- **Quality tier:** `official_doc`
- **Notes:** Use for calibrating data center energy per GB streamed (Activity 7).

#### H2. Malmodin & Lundén 2018 [repeated from C2]
- **What it provides (storage/data center specific):** ICT sector data center energy: ~205 TWh in 2015. Provides breakdown of fixed network, mobile network, data center, and user device energy shares for ICT applications.
- **Quality tier:** `academic_paper`
- **Notes:** Use for cross-checking data center vs. network vs. device energy split.

#### H3. Masanet et al. 2020 — Recalibrating global data center energy-use estimates
- **Full name:** "Recalibrating Global Data Center Energy-Use Estimates"
- **Authors:** Masanet, E., Shehabi, A., Lei, N., Smith, S., Koomey, J.
- **Year:** 2020 (Science, Vol. 367, pp. 984–986, doi: 10.1126/science.aba3758)
- **What it provides:** 2018 global data center electricity consumption: ~205 TWh (~1% of global electricity). US data centers: ~73 TWh. Server count and utilization trends. PUE improvement trajectory. Refutes claims of exponential growth.
- **Locator:** https://www.science.org/doi/abs/10.1126/science.aba3758 ; LBNL PDF: https://datacenters.lbl.gov/sites/default/files/Masanet_et_al_Science_2020.full_.pdf
- **Quality tier:** `academic_paper`
- **Why best:** Authoritative, peer-reviewed Science paper from leading data center researchers. Provides the calibrated global and US data center energy baseline used in most subsequent work.
- **Limitations:** 2018 data. AI-driven demand surge since 2022 means current consumption is substantially higher (IEA 2024 estimates ~415 TWh globally).

#### H4. Shehabi et al. 2016 — United States Data Center Energy Usage Report (LBNL)
- **Full name:** "United States Data Center Energy Usage Report"
- **Authors:** Shehabi, A., Smith, S., Sartor, D., Brown, R., Herrlin, M., Koomey, J., Masanet, E., Horner, N., Azevedo, I., Lintner, W.
- **Year:** 2016 (Lawrence Berkeley National Laboratory, LBNL-1005775)
- **What it provides:** US data center energy: ~70 billion kWh in 2014 (1.8% of US electricity). PUE distribution, server utilization. Storage and network energy within data centers. Provides PUE range (1.2–2.5 for different data center classes).
- **Locator:** https://escholarship.org/uc/item/84p772fc ; LBNL: https://eta-publications.lbl.gov/sites/default/files/lbnl-1005775_v2.pdf
- **Quality tier:** `official_doc`
- **Why best:** Foundational LBNL data center report; provides the PUE, server utilization, and energy breakdown data used in all subsequent LBNL work including Masanet 2020.
- **Limitations:** 2014 data; significantly dated. Pre-AI infrastructure boom.

#### H5. IEA Energy and AI 2024 report
- **Full name:** "Energy and AI" (IEA special report)
- **Author/org:** International Energy Agency
- **Year:** 2024 (April 2024)
- **What it provides:** Global data center electricity consumption ~415 TWh in 2024 (1.5% of global electricity). US share: 45% (~187 TWh). Projected to reach ~945 TWh by 2030. AI-specific data center build-out trends. Provides the most current baseline.
- **Locator:** https://www.iea.org/reports/energy-and-ai ; executive summary: https://www.iea.org/reports/energy-and-ai/executive-summary
- **Quality tier:** `official_doc`
- **Why best:** Most current authoritative global data center energy figure. Essential for anchoring the analysis to 2024 conditions.
- **Limitations:** Aggregated; does not provide per-GB or per-operation breakdowns. Energy demand projections involve significant uncertainty.

#### H6. Greenspector 2023 (repeated from D2)
- **What it provides (social media specific):** Per-app, per-minute energy for 10 major social media apps on smartphone. Includes data volume transmitted (MB/min) per app. TikTok most energy intensive; some apps differ 2× in energy/minute.
- **Quality tier:** `industry_report`
- **Notes:** Provides the user-device component for Activity 7.

### Working values to extract
- Data center energy per GB streamed (kWh/GB) — IEA 2020 streaming analysis
- Average data center PUE for hyperscale: 1.1–1.4 range — Shehabi 2016 / Masanet 2020
- Energy per GB stored for 1 year (kWh/GB/year) — derive from Shehabi 2016 storage energy × capacity
- Upload/transcoding overhead multiplier: assume 3–5× versions created per upload (assumption, record in assumptions.csv)

---

## Topic I: Gasoline Fuel Use per km, Well-to-Wheel CO2e, Water Use in Fuel Production

### Why this matters

Activity 8 is driving 5 km in a small gasoline car. This requires: real-world fuel consumption (L/km), tank-to-wheel CO2e (from fuel combustion), upstream (well-to-tank) CO2e addition, and well-to-wheel water consumption (extraction + refining).

### Recommended sources

#### I1. JEC Well-to-Wheels Report Version 5 (JRC/EUCAR/Concawe 2020)
- **Full name:** "Well-to-Wheels Analysis of Future Automotive Fuels and Powertrains in the European Context — Version 5"
- **Author/org:** JRC (European Commission Joint Research Centre), EUCAR, Concawe
- **Year:** 2020
- **What it provides:** Full well-to-wheel energy use and GHG emissions for gasoline (E5/E10) passenger cars in Europe to 2025+. Upstream (well-to-tank) CO2e for gasoline: ~13–16 gCO2eq/MJ fuel energy. Tank-to-wheel: ~73 gCO2eq/MJ (from combustion). Combined WTW: ~86–89 gCO2eq/MJ → approximately 200–220 gCO2eq/km for a representative small car at ~6.5 L/100km.
- **Locator:** https://www.jecreport5.eu/ ; Concawe PDF: https://www.concawe.eu/wp-content/uploads/JEC-Well-to-Wheels-study-version-5-a-look-into-the-carbon-intensity-of-different-fuelpowertrain-combinations-in-2030.pdf
- **Quality tier:** `official_doc`
- **Why best:** The definitive European WTW standard for automotive fuel analysis. Covers both upstream and combustion emissions with transparent methodology. Used as reference by EU policy. Version 5 includes 2020+ projections.
- **Limitations:** European context (EU grid mix for upstream electricity; European crude oil mix). Does not directly cover US crude mix. Small car definition may differ from "small gasoline car" in Activity 8.

#### I2. US EPA — Greenhouse Gas Emissions from a Typical Passenger Vehicle
- **Full name:** "Greenhouse Gas Emissions from a Typical Passenger Vehicle"
- **Author/org:** US Environmental Protection Agency
- **Year:** Updated 2023
- **What it provides:** Average US passenger car: 404 gCO2e/mile (251 gCO2e/km) for tailpipe emissions only. At 28.2 MPG average US car, or uses GREET for WTW. Also provides: 8,887 gCO2 per gallon gasoline combustion.
- **Locator:** https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle
- **Quality tier:** `official_doc`
- **Why best:** US official reference for passenger vehicle emissions. Well-known, widely used, transparent.
- **Limitations:** US average car (not specifically "small" gasoline car). Tailpipe only — does not include upstream unless combined with GREET.

#### I3. Argonne GREET 2023
- **Full name:** "Greenhouse gases, Regulated Emissions, and Energy use in Transportation (GREET) Model, 2023"
- **Author/org:** Argonne National Laboratory, US Department of Energy
- **Year:** 2023 (annual release)
- **What it provides:** Full lifecycle (well-to-wheel) GHG emissions, energy use, and water consumption for transportation fuels and vehicles. For gasoline: well-to-pump CO2e, combustion CO2e, water consumption per gallon. Light-duty gasoline ICE vehicle: ~350–420 gCO2e/mile WTW depending on car class and fuel mix.
- **Locator:** https://greet.anl.gov/ ; OSTI summary: https://www.osti.gov/servlets/purl/2278803/
- **Quality tier:** `official_doc`
- **Why best:** The US government reference model for lifecycle transportation emissions. Includes water consumption per energy unit for gasoline production. Used by US EPA, DOE, and CARB. Integrates USGS refinery water data.
- **Limitations:** US petroleum and grid context; not directly applicable to global average. Model requires download or web tool access; not all outputs are in published tables.

#### I4. Wu et al. 2009 — Water Consumption in Production of Ethanol and Petroleum Gasoline
- **Full name:** "Water Consumption in the Production of Ethanol and Petroleum Gasoline"
- **Authors:** Wu, M., Mintz, M., Wang, M., Arora, S.
- **Year:** 2009 (Environmental Management, Vol. 44, doi: 10.1007/s00267-009-9370-0; PubMed: 19774326)
- **What it provides:** Water consumption per liter of gasoline produced: 2.8–6.6 L water/L gasoline for conventional US crude sources. Refining stage: 0.60–0.71 L water/L gasoline. Provides the breakdown needed for Activity 8 water footprint.
- **Locator:** https://link.springer.com/article/10.1007/s00267-009-9370-0 ; PubMed: https://pubmed.ncbi.nlm.nih.gov/19774326/
- **Quality tier:** `academic_paper`
- **Why best:** Peer-reviewed, direct estimates of water consumption for petroleum gasoline production specifically (not just refining). Provides the full chain from extraction to pump, essential for the water metric in Activity 8.
- **Limitations:** 2009 data; US focus. Oil field water intensity varies enormously by formation. Canadian oil sands (higher water use) not representative of average.

#### I5. Argonne — Water Consumption in US Petroleum Refineries (2016 GREET companion)
- **Full name:** "Water Consumption in US Petroleum Refineries" (GREET companion report)
- **Author/org:** Argonne National Laboratory
- **Year:** 2016
- **What it provides:** Refinery water consumption factors by crude type and refinery configuration. Provides the water-per-gallon-of-gasoline input for GREET water analysis.
- **Locator:** https://greet.anl.gov/files/refineries-water-2016
- **Quality tier:** `official_doc`
- **Why best:** Directly feeds into GREET; provides updated refinery water factors. More current than Wu 2009 for the refining stage.
- **Limitations:** Refining stage only; excludes extraction and transportation water.

### Working values to extract
- Real-world fuel consumption for small gasoline car (L/100km): assume 6.5–8.0 L/100km based on JRC WTW v5 reference vehicle
- Tank-to-wheel CO2e (gCO2e/km): ~170–210 gCO2e/km for small car, from JRC WTW v5 and EPA
- Well-to-tank upstream CO2e premium: ~15–20% addition above TTW, from JRC WTW v5
- Water consumption per liter of gasoline: 2.8–6.6 L/L fuel — Wu 2009
- Water per km driven (derived: L-water/L-fuel × L-fuel/km)

---

## Topic J: Embodied Infrastructure Allocation (Data Center Embodied Carbon)

### Why this matters

Servers, GPUs, cooling equipment, and building infrastructure all have embodied carbon from manufacturing. Per the scope rules, amortized embodied footprint of data center infrastructure is included. This requires lifecycle assessment data for servers/GPUs and an allocation rule.

### Recommended sources

#### J1. Masanet and Shehabi 2013 — Characteristics of Low-Carbon Data Centers
- **Full name:** "Characteristics of Low-Carbon Data Centres"
- **Authors:** Masanet, E., Shehabi, A., Koomey, J.
- **Year:** 2013 (Nature Climate Change, doi: 10.1038/nclimate1786)
- **What it provides:** Embodied vs. operational energy split for data centers. Finds operational energy dominates (operational >> embodied at the data center level); server utilization improvement is the most impactful lever. Provides framework for amortizing embodied carbon over server lifetimes.
- **Locator:** https://www.nature.com/articles/nclimate1786
- **Quality tier:** `academic_paper`
- **Why best:** Peer-reviewed analysis in Nature Climate Change from the leading data center researchers. Foundational for the operational-vs-embodied breakdown needed in this analysis.
- **Limitations:** 2013; predates GPU-heavy AI infrastructure. GPU embodied carbon is much higher relative to operational than traditional servers.

#### J2. SCARIF 2024 — Carbon Modeling of Cloud Servers with Accelerators (arxiv:2401.06270)
- **Full name:** "SCARIF: Towards Carbon Modeling of Cloud Servers with Accelerators"
- **Year:** 2024 (arXiv:2401.06270)
- **What it provides:** GPU vs. CPU embodied carbon comparison. Each GPU device has 3.4× higher embodied carbon than CPU devices. GPU manufacturing is dominated by manufacturing emissions. Server embodied carbon ~1,200 kg CO2e (Dell) to 775 kg CO2e (HPE) for a 1U server.
- **Locator:** https://arxiv.org/html/2401.06270
- **Quality tier:** `academic_paper`
- **Why best:** Most current peer-reviewed analysis of GPU-era server embodied carbon. Directly addresses the AI inference infrastructure scenario.
- **Limitations:** Preprint. Specific server configurations only. GPU embodied carbon from A100/H100 vendor data may be incomplete.

#### J3. HPE ProLiant DL380 Gen10 Product Carbon Footprint
- **Full name:** HPE Product Carbon Footprint — ProLiant DL380 Gen10 Server
- **Author/org:** Hewlett Packard Enterprise
- **Year:** 2020 (available; for Gen10/Gen10 Plus)
- **What it provides:** Full lifecycle carbon footprint following ISO 14040/14044: manufacturing ~775 kg CO2e; use-phase at typical utilization; transport and EoL. Provides the baseline server embodied carbon figure.
- **Locator:** https://www.hpe.com/psnow/doc/a50004545enw
- **Quality tier:** `engineering_doc`
- **Why best:** Primary vendor disclosure following ISO LCA standards. Used in academic work as reference for server embodied carbon.
- **Limitations:** Specific server model. Does not cover GPU accelerators (H100/A100). Methodology may not fully reflect upstream supply chain.

#### J4. Dell Server Carbon Footprint Whitepaper
- **Full name:** "Carbon Footprint of a Typical Rack Server from Dell"
- **Author/org:** Dell Technologies
- **Year:** 2021
- **What it provides:** Full lifecycle carbon for Dell PowerEdge server: manufacturing ~1,200 kg CO2e. ISO 14040-compliant LCA. Provides breakdown by component.
- **Locator:** https://i.dell.com/sites/content/corporate/corp-comm/en/documents/dell-server-carbon-footprint-whitepaper.pdf
- **Quality tier:** `engineering_doc`
- **Why best:** Primary vendor disclosure; ISO-compliant methodology. Dell servers are widely deployed in hyperscale data centers.
- **Limitations:** Standard server, not GPU server. GPU (H100) embodied carbon is separate and not included.

### Working values to extract
- Server embodied carbon (kg CO2e/server): 775–1,200 kg range — HPE/Dell whitepapers
- GPU embodied carbon multiplier vs. CPU: 3.4× — SCARIF 2024
- Server lifetime (years) for amortization: 4–6 years (assumption, cross-reference Shehabi 2016)
- Embodied carbon per server-year: (total embodied) / (lifetime years)
- Allocation per query: (server-year embodied carbon) / (queries per server per year at utilization)

---

## Topic K: Training-Share Allocation for AI and Recommender Systems

### Why this matters

The analysis must include amortized training cost per query for LLM activities and for social media recommendation systems. The training-share per query depends on: total training compute/energy, expected total inference queries, and inference/training ratio.

### Recommended sources

#### K1. Patterson et al. 2021 (repeated from E2)
- **What it provides (training-share specific):** GPT-3 training: ~1,287 MWh. At the time, Google's ML infrastructure: ~60% inference, ~40% training. Framework for amortizing training over inference lifetime.
- **Notes:** Use to establish the training/inference energy ratio baseline and the per-query training amortization methodology.

#### K2. Patterson et al. 2022 — The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink
- **Full name:** "The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink"
- **Authors:** Patterson, D., Gonzalez, J., Hölzle, U., Le, Q., Liang, C., Munguia, L.M., Rothchild, D., So, D., Texier, M., Dean, J.
- **Year:** 2022 (arXiv:2204.05149; IEEE Micro)
- **What it provides:** Extended analysis showing ML training is 10–15% of Google's total ML energy; inference 60%+. Best practices reduce training energy 100×. Also provides methodology for calculating per-query training carbon amortized over total deployment lifetime.
- **Locator:** https://arxiv.org/abs/2204.05149
- **Quality tier:** `academic_paper`
- **Why best:** Most complete treatment of training/inference split and the amortization methodology. Directly usable for constructing the training-share per query assumption.
- **Limitations:** Internal Google data; not reproducible for other providers. Model scale evolution continues. Training energy per model class continues to grow.

#### K3. Strubell et al. 2019 — Energy and Policy Considerations for Deep Learning in NLP
- **Full name:** "Energy and Policy Considerations for Deep Learning in NLP"
- **Authors:** Strubell, E., Ganesh, A., McCallum, A.
- **Year:** 2019 (ACL 2019, arXiv:1906.02243)
- **What it provides:** Training energy for BERT, Transformer, ELMo, GPT-2. Shows NAS training can produce CO2e equivalent to 5 car lifetimes. Establishes methodology for training carbon estimation: GPU power × training time × PUE × grid intensity.
- **Locator:** https://arxiv.org/abs/1906.02243 ; ACL: https://aclanthology.org/P19-1355/
- **Quality tier:** `academic_paper`
- **Why best:** Foundational paper that established the field of AI energy/carbon measurement. Methodology is transparent and reproducible. Forms basis for all subsequent training carbon work.
- **Limitations:** Pre-GPT-3/4 scale. Models studied are now considered small. PUE assumption (1.58) predates hyperscale efficiency improvements.

#### K4. Dodge et al. 2022 — Measuring the Carbon Intensity of AI in Cloud Instances
- **Full name:** "Measuring the Carbon Intensity of AI in Cloud Instances"
- **Authors:** Dodge, J., Prewitt, T., des Combes, R.T., Odmark, E., Schwartz, R., Strubell, E., Luccioni, A.S., Smith, N.A., DeCario, N., Buchanan, W.
- **Year:** 2022 (ACM FAccT 2022, arXiv:2206.05229)
- **What it provides:** Framework for measuring operational carbon: location-based and time-specific marginal emissions per energy unit for cloud instances. Shows geographic region choice has the largest single impact on AI carbon. Provides carbon intensity data for major cloud regions.
- **Locator:** https://arxiv.org/abs/2206.05229 ; ACM: https://dl.acm.org/doi/10.1145/3531146.3533234
- **Quality tier:** `academic_paper`
- **Why best:** Establishes the software carbon intensity (SCI) framework used for cloud AI carbon calculations. Most rigorous treatment of location and time effects on AI carbon.
- **Limitations:** Cloud-specific methodology. Does not provide energy figures directly; provides a framework for converting energy to carbon.

#### K5. Meta/Facebook recommender system inference energy (secondary estimates)
- **Available source:** Meta disclosed a 10:20:70 ratio of AI infrastructure energy allocation (experimentation:training:inference), with inference at 70%. Source: multiple secondary reports including Contrary Research 2024 "How Much Energy Will It Take To Power AI?"
- **Locator:** https://research.contrary.com/foundations-and-frontiers/ai-inference
- **Quality tier:** `industry_report`
- **Why best among available:** Only available quantified inference/training split from a major social media company's AI infrastructure. Directly relevant to Activity 7's recommendation system overhead.
- **Limitations:** Not a primary technical disclosure. Meta figure may not be representative of all platforms. Recommendation systems differ architecturally from LLMs.

### Working values to extract
- Training/inference energy ratio for LLMs: ~40:60 or ~30:70 (training:inference) — Patterson 2021/2022
- Training energy for reference models: GPT-3 ~1,287 MWh — Patterson 2021
- Per-query training carbon (gCO2e/query): training energy × grid intensity / (total queries over model lifetime)
- Recommendation system inference share: 70% of AI infra energy at Meta — secondary source

---

## Summary Table: Priority Sources by Topic

| Topic | Primary Source(s) | Quality | Key Value(s) |
|---|---|---|---|
| A. Grid CO2e intensity | IEA Emission Factors 2024; EPA eGRID 2023 | official_doc | 445 gCO2/kWh global; 368 gCO2/kWh US |
| B. Grid water intensity | Macknick 2012 NREL; Meldrum 2013 NREL | academic_paper | L/kWh per technology; lifecycle values |
| C. Network energy/GB | Aslan 2018 JIE; Malmodin & Lundén 2018 | academic_paper | 0.06 kWh/GB fixed (2015); 2.9 kWh/GB mobile 3G |
| D. Device power | Carroll & Heiser 2010 USENIX; Greenspector 2023 | academic_paper + industry_report | mW by component; mWh/min by app |
| E. LLM inference energy | Luccioni 2023 FAccT; Jegham 2025 arxiv; TokenPowerBench 2024 | academic_paper | 0.042 kWh/1k tokens; 0.39 J/token H100 |
| F. Image gen energy | Luccioni 2023; Hidden Cost 2025 arxiv | academic_paper | 1.35 kWh/1k images (median of all tested models); 2025 paper: energies per model only in charts (issue #7) |
| G. Video gen energy | Open-Sora 2025; Factorial Funds 2024 | academic_paper + industry_report | ~12 min H100 per 1 min video; ~2 Wh/10s clip (lower bound) |
| H. Social media DC overhead | IEA 2020; Masanet 2020 Science; IEA 2024 | official_doc + academic_paper | 0.055 kWh/GB streamed; PUE 1.1–1.4 |
| I. Gasoline WTW | JRC WTW v5 2020; Argonne GREET 2023; Wu 2009 | official_doc + academic_paper | ~200–220 gCO2e/km WTW; 2.8–6.6 L water/L fuel |
| J. Embodied infra | SCARIF 2024; HPE/Dell PCF whitepapers | academic_paper + engineering_doc | 775–1200 kg CO2e/server; 3.4× GPU multiplier |
| K. Training-share | Patterson 2021/2022; Strubell 2019 | academic_paper | GPT-3 training 1,287 MWh; 60% inference share |

---

## Known Gaps and Uncertainty Flags

**Highest uncertainty topics (require explicit low/central/high range construction):**

1. **Video generation energy (Topic G):** No peer-reviewed direct measurement for commercial Veo/Sora class models. All estimates are engineering-derived from open-source proxies. Uncertainty factor: 5–20×. Mark confidence as `low`.

2. **Social media recommendation overhead (Topic H):** No disclosed per-recommendation or per-served-video energy for TikTok, Instagram, YouTube. Must be estimated from total platform energy / total interactions. Mark confidence as `low`.

3. **LLM inference for frontier models (Topic E):** GPT-4/Claude/Gemini class energy is not directly measured. Must be extrapolated from open-source model benchmarks by parameter count proxy. Mark confidence as `medium-low`.

4. **Grid water intensity global average (Topic B):** Highly sensitive to hydropower boundary assumptions. Macknick 2012 covers US technologies; global average requires mixing with IEA energy mix data. Mark confidence as `medium`.

5. **Embodied infrastructure per query (Topic J):** Allocation depends heavily on server lifetime, utilization rate, and GPU share assumptions. These must all be recorded in assumptions.csv. Mark confidence as `low` to `medium`.

**Lower uncertainty topics (reasonable direct evidence):**

- Grid CO2e intensity (Topic A): Well-covered by IEA/EPA. Confidence `high`.
- Gasoline TTW CO2e (Topic I): Physics-based, well-known. Confidence `high`. WTW premium: `medium`.
- Image generation energy (Topic F): Direct measurement available for SDXL class. Confidence `medium` (proxy for proprietary models).
- Device power (Topic D): Good empirical base. Confidence `medium`.

---

## Source Access Notes

All sources listed should be publicly accessible:

- IEA documents: free registration may be required for some data downloads.
- arXiv papers: fully open access.
- NREL/LBNL reports: open access via OSTI or direct LBNL URLs.
- JRC WTW v5: open access via jecreport5.eu and Concawe.
- Argonne GREET: model is free download; some outputs are in published tables/OSTI reports.
- EPA eGRID: open access via EPA website; CSV data files available.
- HPE/Dell PCF documents: publicly available PDFs from vendor sites.
- Greenspector: blog-format; free access; full methodology details may require contacting authors.
- Luccioni FAccT 2024: open access via ACM DL and arXiv.
- ecoinvent: commercial database; may require institutional license for direct data extraction.

---

## Topic L: Netflix / Video Streaming (2-Hour Movie)

### Why this matters

Streaming a 2-hour movie requires estimating: (1) TV display power, (2) home network contribution, (3) internet backbone and CDN delivery energy (a function of data volume × network energy intensity), and (4) Netflix backend compute and storage overhead. The display is expected to dominate; network and backend are secondary but non-negligible at 1080p bitrates.

### Evidence categories and recommended sources

#### L1. TV active power — NRDC / LBNL television energy reports
- **What it provides:** Measured on-mode power consumption for television sets by screen size and technology. Most relevant: 50-inch LED LCD class, measured at wall socket.
- **Locator:** NRDC: https://www.nrdc.org/sites/default/files/televisions-energy-efficiency-policy-design-report.pdf ; LBNL: https://eta-publications.lbl.gov/sites/default/files/lbnl-52410.pdf
- **Quality tier:** `industry_report` (NRDC testing) / `official_doc` (LBNL government research lab)
- **Why best:** Independent laboratory measurements at the wall socket — far more reliable than manufacturer claimed power figures. Covers a full range of TV screen classes.
- **Limitations:** Models tested vary by year; most current reports reflect 2020–2022 units. OLED TVs draw less; older LED draws more. Bright-room calibration mode power can exceed tested figures by 2–3×.

#### L2. Netflix bitrate and data volume per resolution — Netflix official documentation
- **What it provides:** Data usage per hour at each quality tier (SD / HD 1080p / Ultra HD 4K) in GB/hr and required Mbps.
- **Locator:** https://help.netflix.com/en/node/306
- **Quality tier:** `official_doc`
- **Why best:** Primary Netflix source for bitrate assumptions. Directly sets the data volume for network energy calculation.
- **Limitations:** Reports maximum Mbps (variable bitrate can be lower in practice). Actual data consumption often 20–30% below stated maximums due to adaptive bitrate scaling.

#### L3. Netflix backend energy — Netflix ESG / Sustainability Reports
- **What it provides:** Total Netflix annual electricity consumption (all operations including AWS cloud). Cross-referenced with estimated viewing hours to derive Wh/viewing-hour for backend delivery.
- **Locator:** https://s22.q4cdn.com/959853165/files/doc_downloads/2023/05/2022-Netflix-ESG-Report.pdf
- **Quality tier:** `industry_report`
- **Why best:** Primary company disclosure. Only available source for Netflix-specific backend energy at company level.
- **Limitations:** Self-reported. May not reflect full scope 3 cloud energy. Allocation to specific streaming vs. corporate activity not disclosed. Treat as order-of-magnitude estimate.

#### L4. IEA 2020 streaming energy breakdown (already in source_data.csv as SD_D003, SD_D004)
- **What it provides:** Cross-check: device 72% / network 23% / data center 5% of total streaming energy. 0.077 kWh/hr for average global streaming.
- **Why useful:** Provides a self-consistent system-level sanity check for the component-by-component estimate.

### Working values to extract
- 50-inch LED TV on-mode power (W), range and central: SD_L001
- Netflix HD 1080p data usage (GB/hr): SD_L002
- Netflix backend energy per viewing-hour (Wh/hr): SD_L003
- Home router power (already covered by AS_NF005 as assumption, not a separate source row)

---

## Topic M: Hamburger (100 g Beef Patty)

### Why this matters

The hamburger's footprint is dominated by beef production, which drives large CO2e through enteric fermentation, land-use change, and manure management. Water footprint is similarly dominated by beef (irrigation of feed crops, drinking water). Cooking energy and bun/vegetable components are small by comparison but are included for completeness.

### Evidence categories and recommended sources

#### M1. Food lifecycle CO2e — Poore & Nemecek 2018 (Science)
- **Full name:** "Reducing food's environmental impacts through producers and consumers"
- **Authors:** Poore, J., Nemecek, T.
- **Year:** 2018 (Science, Vol. 360, Issue 6392, doi: 10.1126/science.aaq0216)
- **What it provides:** Global meta-analysis of lifecycle GHG emissions for 570 food products from 119 countries. Beef from beef herds: median 60 kg CO2e/kg retail weight; range 9–105 kg CO2e/kg. Bun component (wheat-based products): ~1.4 kg CO2e/kg.
- **Locator:** https://www.science.org/doi/10.1126/science.aaq0216 ; supplementary data: https://science.sciencemag.org/content/suppl/2018/06/01/science.aaq0216.DC1
- **Quality tier:** `academic_paper`
- **Why best:** The gold-standard food LCA study. Largest dataset, covers full supply chain, includes land-use change. Widely used in IPCC reports and policy documents.
- **Limitations:** Uses functional unit of kg product at retail; assumes global average production mix. Does not separate fast-food vs. home-cooked. Published 2018; land-use-change figures may have evolved.

#### M2. Blue water footprint of beef — Mekonnen & Hoekstra 2012
- **Full name:** "A global assessment of the water footprint of farm animal products"
- **Authors:** Mekonnen, M.M., Hoekstra, A.Y.
- **Year:** 2012 (Ecosystems, doi: 10.1007/s10980-012-9775-z)
- **What it provides:** Global average water footprints by animal product, broken down into blue (surface/groundwater), green (precipitation), and grey (pollution dilution) water. Beef blue water: 550 L/kg; total virtual water 15,400 L/kg (mostly green — not used here).
- **Locator:** https://link.springer.com/article/10.1007/s10584-011-0067-5
- **Quality tier:** `academic_paper`
- **Why best:** Most comprehensive global blue-water footprint dataset for animal products. Blue water is the correct metric for freshwater consumption accounting.
- **Limitations:** Global average masks wide regional variation (dryland cattle: minimal blue water; feedlot with irrigated feed: very high). 2012 data.

#### M3. Beef production primary energy — Canning et al. 2010 (USDA ERS)
- **Full name:** "Energy Use in the US Food System"
- **Authors:** Canning, P., Charles, A., Huang, S., Polenske, K.R., Waters, A.
- **Year:** 2010 (USDA ERS Economic Information Bulletin No. 94)
- **What it provides:** Primary fossil energy demand by food system stage (agriculture, processing, transport, retail, home preparation). Meat production energy: approximately 30–55 MJ/kg retail for beef-class products.
- **Locator:** https://www.ers.usda.gov/webdocs/publications/46457/8175_eib94_1_.pdf
- **Quality tier:** `official_doc`
- **Why best:** USDA government data covering full US food system supply chain. Distinguishes fossil/primary energy from embedded solar energy.
- **Limitations:** US-specific. Does not isolate beef alone cleanly from all cattle products. Published 2010 — methodology may have shifted.

#### M4. Cooking energy — direct estimation
- Cooking one hamburger patty: electric griddle or burner ~1500–2000 W × 4–5 min = 100–170 Wh. Central 150 Wh. No single academic reference needed for this direct estimate; it is derived from appliance power specs.

### Working values to extract
- Beef CO2e per kg retail (kg CO2e/kg), low/central/high: SD_M001
- Beef blue water per kg (L/kg), low/central/high: SD_M002
- Wheat/bun CO2e per kg (kg CO2e/kg): SD_M003
- Beef production primary energy (MJ/kg), range: SD_M004

---

## Topic N: Black Coffee (1 Litre, Drip/Filter)

### Why this matters

The footprint of 1L of black coffee comes primarily from the cultivation and processing of the coffee beans, not from brewing energy. Most of the lifecycle CO2e is generated upstream (cultivation, drying/washing, roasting, transport) and the water footprint is mainly from irrigation at origin. Brewing energy is secondary.

### Evidence categories and recommended sources

#### N1. Coffee lifecycle CO2e — multiple LCA studies
- **Key sources:**
  - Salomone, R. (2003): LCA of Sicilian coffee. *International Journal of LCA*, 8(3), 147–163. Provides early foundational data.
  - Humbert, S. et al. (2009): LCA of Nespresso coffee capsule system. Provides per-cup estimates.
  - Roibás, L. et al. (2023): review and synthesis of coffee LCA studies; range 8–20 kg CO2e/kg roasted coffee.
- **Quality tier:** `academic_paper`
- **What they provide:** GHG footprint per kg roasted coffee including cultivation, washing, drying, roasting, packaging, transport. Range 8–20 kg CO2e/kg depending on origin and allocation method.
- **Why best:** Multiple peer-reviewed studies provide a range for the central estimate. No single "gold standard" exists comparable to Poore & Nemecek for coffee.
- **Limitations:** Wide range due to different origins, processing methods, system boundaries, and allocation rules. Studies from 2003–2023 reflect different production contexts.

#### N2. Coffee blue water footprint — Hoekstra & Mekonnen 2012
- **Full name:** "The water footprint of coffee and tea consumption in the Netherlands"
- **Authors:** Hoekstra, A.Y., Mekonnen, M.M.
- **Year:** 2012 (*Ecological Economics*, doi: 10.1016/j.ecolecon.2011.09.029)
- **What it provides:** Water footprint of coffee by type: Arabica blue water ≈ 140 L/kg roasted. Total virtual water ~17,000 L/kg (mostly green/rain — not used here).
- **Locator:** https://www.sciencedirect.com/science/article/abs/pii/S0921800911003144
- **Quality tier:** `academic_paper`
- **Why best:** Most cited water footprint analysis for coffee from the leading water footprint research group.
- **Limitations:** Global average; irrigated-region coffee has much higher blue water.

#### N3. Drip coffee maker energy — LBNL / DOE appliance data
- **What it provides:** Measured power and brew-cycle duration for standard drip coffee makers: heating element 800–1000 W, brew cycle ~5–8 minutes. Implies ~65–130 Wh per litre.
- **Locator:** https://eta-publications.lbl.gov/sites/default/files/lbnl-52410.pdf
- **Quality tier:** `official_doc`
- **Why best:** Government laboratory measurement; LBNL appliance energy measurement program is the standard US reference.
- **Limitations:** Varies by coffee maker model. Warming plate energy excluded from session boundary.

### Working values to extract
- Coffee lifecycle CO2e (kg CO2e/kg roasted coffee), low/central/high: SD_N001
- Coffee blue water (L/kg roasted coffee), low/central/high: SD_N002
- Drip coffee maker energy per litre brewed (Wh/L): SD_N003

---

## Topic O: PlayStation 5 Online Multiplayer Gaming (2 Hours)

### Why this matters

PS5 gaming energy is driven by console power (~120 W typical during gameplay) and display power (~100 W for 50-inch LED). Network data consumption for online gaming is much smaller than for video streaming, so network energy is a minor component. Game server backend energy is the least transparent and most poorly sourced component.

### Evidence categories and recommended sources

#### O1. PS5 power consumption — independent hardware testing
- **Key sources:**
  - Digital Foundry / Eurogamer PS5 deep-dive (2020): wall-socket measurement, gameplay range 100–217 W.
  - Tom's Hardware PS5 power consumption test: confirms 100–200 W range across game titles.
  - Sony official spec sheet: maximum rated power 340 W (not a typical gameplay figure).
- **Locator:** https://www.eurogamer.net/digitalfoundry-2020-ps5-deep-dive
- **Quality tier:** `industry_report`
- **Why best:** Independent wall-socket measurements across multiple game titles. The most credible available data for a consumer gaming device.
- **Limitations:** Not peer-reviewed. Measurements taken at PS5 launch; typical gameplay power may vary with game type and PS5 software updates.

#### O2. Online gaming data transfer — ISP documentation and game industry guidance
- **What it provides:** Typical bandwidth consumption for online multiplayer gaming: 40–300 MB/hr depending on game type, player count, and presence of voice chat.
- **Locator:** Various ISP bandwidth guidance (e.g., https://www.xfinity.com/hub/internet/online-gaming-speed); game developer documentation.
- **Quality tier:** `industry_report`
- **Why best:** Only available source type; no academic peer-reviewed literature specifically quantifies per-session multiplayer data volumes.
- **Limitations:** Range is wide and game-type specific. Not independently verified. Secondary commentary level sourcing.

#### O3. Game server power per player — engineering estimation
- No primary academic literature quantifies per-player game server energy. The allocation assumption (AS_PS004) is derived from a first-principles engineering estimate: typical server 200–500 W serving 50–100 players = 2–10 W/player. Treated as a high-uncertainty assumption.
- The "hidden cost" from server backend is expected to be small relative to console + display power for this activity type.

### Working values to extract
- PS5 gameplay power (W), low/central/high: SD_O001
- Online gaming data transfer (MB/hr), low/central/high: SD_O002
- Game server power per player: derived assumption only (AS_PS004); no source row needed

---

## Next Steps

Once this plan is approved, proceed to Step 5: populate `source_data.csv` by extracting specific numeric values from each listed source, one row per value, following the schema in `doc/03_output_schema.md`.

Priority extraction order:
1. IEA emission factors and EPA eGRID (Topic A) — used by every activity
2. Argonne GREET / JRC WTW v5 (Topic I) — gasoline car (most direct evidence)
3. Macknick 2012 + IEA water (Topic B) — used by every activity
4. Aslan 2018 + Malmodin 2018 (Topic C) — used by social/LLM activities
5. Luccioni 2023 + Jegham 2025 (Topics E, F) — LLM and image generation
6. Carroll & Heiser 2010 + Greenspector 2023 (Topic D) — social media device
7. Open-Sora 2025 + Factorial Funds (Topic G) — video generation (lowest confidence)
8. Masanet 2020 + Shehabi 2016 + IEA 2024 (Topic H) — social media data center
9. SCARIF 2024 + HPE/Dell PCF (Topic J) — embodied carbon
10. NRDC/LBNL TV power + Netflix ESG + Netflix bitrate (Topic L) — Netflix streaming
11. Poore & Nemecek 2018 + Mekonnen & Hoekstra 2012 + Canning 2010 (Topic M) — hamburger
12. Multiple coffee LCA studies + Hoekstra coffee water (Topic N) — coffee
13. Digital Foundry PS5 power + ISP gaming data (Topic O) — PS5 gaming
10. Patterson 2021/2022 + Strubell 2019 (Topic K) — training allocation
