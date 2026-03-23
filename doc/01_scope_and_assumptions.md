# Specification for Comparing Resource Use of Selected Human Activities

## Objective

Produce a realistic comparative estimate of the resource use of several human activities, measured per activity instance, across three dimensions:

1. energy consumption
2. climate footprint as CO2e
3. freshwater consumption

The purpose is to compare these activities to each other as realistically as possible, including not only the immediately visible resource use but also hidden yet reasonably attributable upstream and backend costs.

This is not a life-cycle assessment of the entire surrounding ecosystem. It is an activity-level attribution exercise: estimate the marginal and amortized resource use that can realistically be assigned to one instance of each activity.

## Activities to compare

Estimate the resource use for each of the following:

1. A 1-hour chat session (60 messages: 30 user turns + 30 assistant turns, 12 web-search tool calls) with an LLM agent using a lightweight commercial model with medium effort
2. A 1-hour chat session (60 messages: 30 user turns + 30 assistant turns, 12 web-search tool calls) with an LLM agent using a current flagship commercial model with high effort and extended reasoning
3. Generating one 2K-resolution image with Nano Banana 2 / Gemini 3.1 class image generation
4. Generating one 5-second video at 720p with Veo 3.1 class video generation
5. Uploading and storing 10 separate 2K-resolution images on a social media platform such as TikTok or Instagram, each for 1 year
6. Uploading and storing one 30-second 720p video on a social media platform such as TikTok or Instagram for 1 year
7. Scrolling a social media feed on a phone for 1 hour, effectively watching 54 minutes of streamed video while skipping 180 videos and generating analytics and behavioral tracking data
8. Driving 5 kilometers in a small 5-seat gasoline car such as a Volkswagen or Toyota class vehicle
9. Driving 5 kilometers in a small 5-seat battery electric car (Hyundai Ioniq Electric 2022 class)
10. Watching a 2-hour movie from Netflix over home WiFi on a 50-inch LED television
11. Eating one hamburger with a 100 g beef patty (no cheese)
12. Eating one hamburger with a 100 g plant-based patty (Beyond Burger / Impossible Burger class, no cheese)
13. Drinking 1 litre of brewed black coffee (drip/filter method)
14. Playing 2 hours of online multiplayer gaming on PlayStation 5 on a 50-inch LED screen over home WiFi

## Metrics to report

For every activity, report:

1. Energy consumption
   - primary unit: Wh
   - also show kWh where useful

2. Climate footprint
   - use CO2e, not plain CO2
   - primary unit: grams CO2e
   - also show kg CO2e where useful

3. Freshwater consumption
   - use freshwater consumption, not withdrawal
   - primary unit: liters

## General attribution rule

The comparison must include all resource use that can realistically be attributed to the activity, even if the user does not directly see it.

This includes:

- direct user-device marginal energy use caused by the activity
- backend compute
- storage
- networking and data transmission
- caching and CDN use
- replication where relevant
- analytics and behavioral tracking
- ranking, recommendation, and ad-tech processing where relevant
- moderation and safety scanning where relevant
- amortized embodied footprint of relevant infrastructure
- small amortized share of AI model training where relevant

This does not include costs that exist independently of the activity and cannot reasonably be attributed to it on a marginal basis.

## Explicit inclusion and exclusion rules

### Include

#### For digital and online activities
Include the following where applicable:

- User-side marginal device power
  - only the additional phone or device power caused by the activity
  - not whole-device daily baseline

- Access network and internet transmission
  - Wi-Fi or mobile access energy as applicable
  - backbone, transit, CDN, and edge delivery
  - retransmissions and normal inefficiencies as part of system overhead where supportable

- Platform backend
  - request handling
  - storage
  - replication
  - transcoding and compression and format processing
  - caching
  - feed generation and ranking
  - recommendation systems
  - ad-targeting and auction infrastructure where relevant
  - moderation, safety, and scanning pipelines where relevant
  - logging and analytics processing
  - long-tail storage during specified storage horizon

- Amortized embodied infrastructure
  - data center buildings if supportable
  - servers, GPUs, TPUs, and CPUs
  - storage devices
  - networking equipment
  - attributable fraction of infrastructure manufacture and deployment over its lifetime and throughput

- AI training share
  - a small amortized share of training for LLMs, image generation, and video generation models
  - a small amortized share of recommender, ranking, and ad models for social media cases

- Average electricity mix
  - use an average-energy-source assumption rather than a specific green or dirty regional grid

#### For gasoline car activity
Include:

- direct fuel use during the 5 km trip
- well-to-wheel climate footprint, not only tailpipe CO2
- upstream fuel extraction, refining, transport, and distribution
- freshwater consumption associated with fuel production and refining

### Exclude

Do not include:

- manufacturing of the user’s phone
- manufacturing of the user’s home Wi-Fi router unless it is directly material and clearly attributable
- manufacturing of the car itself
- construction and maintenance of roads
- human labor
- office overhead of companies
- corporate overhead not meaningfully attributable to the specific activity
- user time cost
- rebound effects or second-order behavior changes after the activity
- societal impacts beyond resource use

## Electricity and climate assumptions

For converting energy to climate footprint:

- use an average electricity mix representative of broad real-world usage rather than a specific operator’s claimed renewable mix
- use CO2e intensity of average electricity, not a cherry-picked grid
- when fuel is involved, use well-to-wheel CO2e

The analysis should make clear that actual values can vary greatly by geography and energy source, but the goal here is a representative average comparison.

## Water accounting assumption

Use freshwater consumption throughout.

Do not mix this with water withdrawal. If a source reports water withdrawal, it should only be used with caution and preferably translated or excluded unless clearly appropriate.

For electricity-related water use, use average water consumption associated with electricity generation. For digital infrastructure, include water associated with:

- electricity generation
- data center cooling where relevant and supportable
- attributable infrastructure production if reasonable data exists

## Treatment of uncertainty

This comparison must not present false precision.

For each activity, provide:

- a central estimate
- a low-high plausible range
- a confidence note or qualitative uncertainty level

Where precise values are unavailable, use informed estimation and interpolation, but make that explicit.

## Output structure required later

When the calculations are eventually done, present the result for each activity broken into at least these layers where possible:

1. Direct marginal user-device contribution
2. Operational digital, backend, or fuel-use contribution
3. Hidden, amortized, or embodied contribution
4. Total

And report totals for:

- Wh or kWh
- g CO2e or kg CO2e
- liters freshwater consumption

Also provide:

- one overall comparison table for all activities
- one second comparison table zoomed into the digital activities only, since the car may otherwise dominate the scale

# Activity-specific assumptions

## 1) LLM session: lightweight model, medium effort — 1 hour

### Definition
A 1-hour chat session consisting of 60 total messages (30 user turns + 30 assistant turns) with an LLM agent, using a commercial lightweight model currently in real use from major providers such as OpenAI, Anthropic, or Google.

### Model selection requirement
The eventual analysis must choose a lightweight model class that is:

- commercial
- currently deployed and in use
- comparable across major providers if possible
- supported by enough public information to make a defensible estimate

This may be:

- one representative model, or
- an average of comparable lightweight offerings across OpenAI, Anthropic, and Google, if that produces a better estimate

### Effort level
Medium effort should represent a normal capable assistant response mode, not maximum internal reasoning effort.

### Tool usage
This session must include:

- 12 web-search tool usages total (approximately one every 5 exchanges)

### Token-budget and scaling requirement
The eventual analysis must define a concrete workload for the 1-hour session:

- average input tokens per user turn
- average output tokens per assistant turn
- web-search context injection per tool call
- context accumulation behavior across turns (KV-cache overhead)
- whether scaling from a shorter baseline is linear or non-linear

It must explicitly assess context growth across the session, not assume linear scaling from shorter conversations.

## 2) LLM session: flagship model, high effort — 1 hour

### Definition
A 1-hour chat session consisting of 60 total messages (30 user turns + 30 assistant turns) with an LLM agent, using a current flagship commercial model from OpenAI, Anthropic, or Google.

### Model selection requirement
The eventual analysis must choose a flagship model class that is:

- current-generation
- commercial and actually in use
- suitable for high effort or extended thinking type usage
- supported by enough public information to estimate resource use

This may be:

- one representative flagship model, or
- an average across comparable flagship offerings if defensible

### Effort level
High effort here should mean the provider’s advanced reasoning mode, comparable to:

- OpenAI extended thinking or high effort
- Claude high effort or extended reasoning
- similar premium reasoning mode

### Tool usage
This session must include:

- 12 web-search tool usages total (approximately one every 5 exchanges)

### Token-budget and scaling requirement
The eventual analysis must define a concrete workload for the 1-hour session:

- average input tokens per user turn
- average output tokens per assistant turn
- tool-related tokens and tool result context injected per search
- additional internal compute or inference overhead associated with high-effort reasoning
- context accumulation behavior and whether it introduces non-linear scaling at session length
- whether extended reasoning chains grow longer at later turns due to accumulated context

This should be specific enough that the workload can be estimated, even if exact hidden provider internals are not public. Non-linear effects must be assessed explicitly, not assumed away.

### Training attribution
Include:

- small amortized share of model training
- small amortized share of serving infrastructure manufacture

## 3) Image generation: one 2K image

### Definition
Generate one 2K-resolution image using a Nano Banana 2 or Gemini 3.1 class commercial image generation system.

### Include

- user-side request overhead if meaningful
- inference compute
- any normal retries, staging, decoding, or serving overhead if reasonably attributable
- small amortized training share
- amortized serving infrastructure share

### Exclude

- subsequent long-term social-media hosting unless separately counted under upload activity

## 4) Video generation: one 5-second 720p video

### Definition
Generate one 5-second video at 720p using a Veo 3.1 class commercial video generation system.

### Include

- request handling
- model inference and generation compute
- temporary storage and processing
- encoding and output packaging if relevant
- small amortized training share
- amortized serving infrastructure share

### Exclude

- later social media upload and distribution unless counted separately

## 5) Uploading and storing 10 separate 2K images on social media

### Definition
Upload 10 separate 2K-resolution images to a social media platform such as TikTok or Instagram and store each for 1 year. Each image represents a separate upload/post and is processed independently.

### Include

- user-side upload energy
- network transmission
- backend ingestion
- image processing, resizing, compression, and thumbnail generation
- moderation and safety scanning where relevant
- storage for 1 year
- replication, backups, and CDN caching where appropriate
- metadata storage
- attributable analytics and logging overhead related to the upload event
- small amortized infrastructure share

### Exclude

- downstream viewing by other users
- ad delivery caused by later audience engagement

### Batch overhead note
The 10 images are treated as independent uploads. A small shared session overhead (analytics event, session establishment) is included but is negligible. Scaling from a single-image case is approximately linear.

## 6) Uploading and storing one 30-second 720p video on social media

### Definition
Upload one 30-second 720p video to a social media platform such as TikTok or Instagram and store it there for 1 year.

### Include

- user-side upload energy
- network transmission
- backend ingestion
- transcoding into multiple delivery formats and bitrates
- thumbnails and previews
- moderation and safety scanning
- metadata generation
- storage for 1 year
- replication, CDN preparation, and caching
- upload-event analytics and logging
- small amortized infrastructure share

### Exclude

- later viewer playback by other users
- later ranking and ad-serving caused by audience consumption beyond what is directly tied to the upload event itself

### Fixed vs. duration-proportional overhead note
Transcoding has a fixed per-upload component (job setup, preview generation, moderation initiation) and a duration-proportional component (encoding time scales with video length). These must be modeled separately; simple proportional scaling from a shorter video baseline without addressing fixed overhead is not acceptable.

## 7) Scrolling a social media feed for 1 hour on phone

### Definition
A user scrolls a social media feed on a phone for 1 hour.

Assume:

- total of 54 minutes of transmitted and decoded video playback
- 180 videos skipped after 2 seconds each
- total data: approximately 0.90 GB (0.81 GB playback + 0.09 GB skipped)
- autoplay resolution as typically delivered by platform behavior
- access-network assumption should use an average of Wi-Fi and mobile-network conditions, unless the later analysis finds it better to report both separately and then average them

### Include

- marginal phone power for 1 hour of feed use
- video decoding, screen, and radios attributable to the activity
- network transmission for streamed previews and watched content
- CDN and edge delivery
- backend feed serving
- recommendation and ranking workload
- analytics and behavioral tracking
- logging of skips, dwell time, view completion, interaction signals, and session data
- ad-tech, targeting, auction, and profile update overhead to the extent normally triggered by this kind of session
- moderation and safety systems where activity-level attribution is reasonable
- small amortized share of recommender, ranking, and ad-model training
- small amortized share of serving infrastructure manufacture

### Important note
This activity is not just 1 hour of video streaming. It explicitly includes the hidden platform machinery triggered by feed usage. Scaling from a 10-minute baseline is approximately but not exactly linear — per-session fixed overhead is small, and behaviour assumptions (skips per minute, playback fraction) are approximately stationary over an hour.

## 8) Driving 5 km in a small gasoline car

### Definition
Drive 5 kilometers in a small 5-seat gasoline passenger car, such as a Volkswagen or Toyota class vehicle.

### Assumptions
Use a realistic real-world mixed-driving fuel consumption assumption, not idealized lab-cycle values.

Assume:

- 1 occupant
- normal urban and mixed-use driving rather than highway-only best case

### Include

- direct gasoline combustion
- upstream extraction, refining, transport, and distribution of fuel
- well-to-wheel CO2e
- freshwater consumption from fuel production and refining

### Exclude

- manufacturing of car
- road construction and maintenance
- parking infrastructure

## 9) Driving 5 km in a small battery electric car

### Definition
Drive 5 kilometers in a small 5-seat battery electric vehicle (BEV), Hyundai Ioniq Electric (2022) class. This is a direct variant of Activity 8 (gasoline car), with the same trip distance, occupancy, and driving conditions but using grid electricity instead of gasoline.

### Functional unit
One 5 km trip.

### Assumptions
Use realistic real-world mixed-driving energy consumption, not idealized WLTP test-cycle values.

Assume:

- 1 occupant
- normal urban and mixed-use driving rather than highway-only best case
- charging from grid electricity at average grid carbon intensity (consistent with other activities)
- Level 2 home charger with typical charging efficiency (~90% central)

### Include

- Electricity consumption from the grid for the 5 km trip (at the wall, including charging losses)
- Well-to-wheel CO2e via grid electricity generation (upstream fuel extraction, power plant combustion, transmission losses — all embedded in grid CO2 intensity factor)
- Freshwater consumption from electricity generation (via grid water intensity)

### Exclude

- Manufacturing of the car or battery
- Road construction and maintenance
- Parking infrastructure
- Battery degradation or replacement
- Home charger manufacturing

### Required assumptions resolved

- **Vehicle model class:** Hyundai Ioniq Electric (2022) — 38.3 kWh battery, 100 kW motor. Representative of a small/compact BEV available 2019–2022.
- **WLTP energy consumption:** 13.8 kWh/100km (official rated).
- **Real-world energy consumption:** 15.3 kWh/100km (ev-database.org estimate, accounting for climate, driving style, and auxiliary loads). Low: 13.8 kWh/100km (WLTP, best-case). High: 21.9 kWh/100km (cold weather, aggressive driving — worst-case from ev-database range).
- **Charging efficiency:** Central 90% (Level 2 AC home charger). Low: 92% (high-efficiency charger). High: 85% (older charger or extreme cold).
- **Grid CO2 and water:** Same global constants as all other electricity-consuming activities (IEA 2024 global average 445 gCO2e/kWh; Meldrum 2013 grid water 1.26 L/kWh).
- **Comparability with gasoline car:** Same trip distance (5 km), same occupancy (1), same driving conditions (mixed urban/suburban). Only the powertrain and fuel source differ.

---

## 10) Watching a 2-hour Netflix movie (WiFi + 50-inch LED TV)

### Definition
A single completed 2-hour movie-streaming session from Netflix, watched on a 50-inch LED smart television using its native Netflix application, over a home WiFi connection.

### Functional unit
One 2-hour movie streaming session.

### Include

- Marginal electricity use of the 50-inch LED display during the 2-hour session
- Marginal electricity contribution of the home WiFi router attributable to the session
- Internet transmission (ISP last-mile, backbone, CDN, and edge delivery) at 1080p HD quality
- Netflix-side backend resource use: CDN caching, telemetry, API delivery, and storage
- Amortized embodied digital infrastructure share, consistent with other activities

### Exclude

- Manufacturing of the television
- Manufacturing of the router
- Browsing or searching for content before playback begins
- Advertising infrastructure (Netflix is a subscription service without standard ad delivery)

### Required assumptions resolved

- **Playback resolution:** 1080p HD as central estimate (5 Mbps; 3 GB/hr; 6 GB for 2 hours). Low scenario: 720p/SD mix (3 GB). High scenario: 4K UHD (14 GB).
- **Playback device type:** 50-inch LED smart TV with native Netflix app. No separate streaming stick or external device.
- **TV power:** Central 100 W (NRDC/LBNL measured range 68–130 W). Low 70 W; High 150 W.
- **Session scope:** Pure playback of a chosen movie; no browsing overhead.

---

## 10) Eating one hamburger with a 100 g beef patty

### Definition
One hamburger consisting of a 100 g raw beef patty, a standard bun, and typical vegetable and condiment components. No cheese.

### Functional unit
One hamburger meal item.

### Include

- Beef production and processing attributable to the 100 g raw patty (enteric fermentation, feed production, land-use change, processing, transport — system boundary cradle to retail, per Poore & Nemecek 2018)
- Bun (approximately 50 g): wheat cultivation, milling, baking, packaging, and transport
- Typical vegetable and condiment components (approximately 30 g vegetables + 10 g condiments)
- Direct cooking energy (pan-frying or grilling the patty and toasting the bun)
- Freshwater consumption across the beef supply chain (blue water only, not precipitation)

### Exclude

- Cheese (excluded per task specification)
- Fries, drink, or side items
- Restaurant building overhead or labor
- Food waste after serving
- Plate, tray, or cutlery manufacturing

### Required assumptions resolved

- **Patty weight definition:** 100 g refers to raw pre-cooking weight. Cooking causes ~25–30% weight loss.
- **Burger composition:** 100 g raw beef + 50 g bun + 30 g vegetables (lettuce, tomato, onion) + 10 g condiments (ketchup, mustard).
- **Cheese:** Excluded.
- **Cooking energy:** Central 150 Wh (electric burner or griddle). Low 100 Wh; High 200 Wh.
- **Primary source for CO2e:** Poore & Nemecek 2018 (Science) — median 60 kg CO2e/kg retail beef.
- **Water:** Blue water footprint per Mekonnen & Hoekstra 2012 — 550 L/kg beef (central), range 400–700 L/kg.

---

## 12) Eating one hamburger with a 100 g plant-based patty

### Definition
One hamburger consisting of a 100 g plant-based burger patty (Beyond Burger / Impossible Burger class — pea protein and soy-based), a standard bun, and the same vegetable and condiment components as the beef hamburger (Activity 11). No cheese. This is a direct variant of Activity 11, substituting the beef patty with a nutritionally comparable plant-based patty.

### Functional unit
One hamburger meal item.

### Include

- Plant-based patty production and processing attributable to the 100 g patty (ingredient cultivation — pea protein, soy protein, canola oil, coconut oil — processing, extrusion, packaging, refrigerated transport)
- Bun (approximately 50 g): identical to beef burger (wheat cultivation, milling, baking, packaging, transport)
- Typical vegetable and condiment components (approximately 30 g vegetables + 10 g condiments): identical to beef burger
- Direct cooking energy (pan-frying or grilling the patty and toasting the bun): identical to beef burger
- Freshwater consumption across the plant-based patty supply chain (blue water only)

### Exclude

- Cheese (excluded per task specification, consistent with beef burger)
- Fries, drink, or side items
- Restaurant building overhead or labor
- Food waste after serving
- Plate, tray, or cutlery manufacturing

### Required assumptions resolved

- **Patty type:** Beyond Burger / Impossible Burger class — a commercially available pea-protein and soy-protein based burger patty designed to be nutritionally comparable to ground beef. Key ingredients: pea protein isolate, canola oil, coconut oil, rice protein, flavoring.
- **Patty weight definition:** 100 g refers to the patty weight as sold (plant-based patties have minimal cooking weight loss compared to beef — ~5–10% vs 25–30% for beef).
- **Nutritional comparability:** A 100 g Beyond Burger patty provides ~20 g protein, ~14 g fat, 250 kcal — comparable to a 100 g raw beef patty (~20 g protein, ~20 g fat, 254 kcal). Protein content is matched; fat content is slightly lower.
- **Burger composition:** 100 g plant-based patty + 50 g bun + 30 g vegetables (lettuce, tomato, onion) + 10 g condiments (ketchup, mustard). Identical non-patty components to beef burger.
- **Cheese:** Excluded, consistent with beef burger.
- **Cooking energy:** Central 150 Wh (same as beef burger — similar pan-frying or grilling process). Low 100 Wh; High 200 Wh.
- **Primary source for CO2e:** Beyond Burger 3.0 LCA (Blonk Consultants, 2022, commissioned by Beyond Meat) — 3.8 kg CO2e/kg product (excl. land use change). Cross-checked with Poore & Nemecek 2018 tofu data (3.2 kg CO2e/kg), PMC meat substitutes review (2.19 ± 0.65 kg CO2e/kg average), and UK plant-based burger LCA (Sustainability 2024).
- **Water:** Soy/pea blue water footprint from Mekonnen & Hoekstra 2012 methodology. Soybeans: ~70 L/kg blue water. For processed plant-based patty (concentration factor ~2×): ~100–200 L/kg product. Central: 150 L/kg → 15 L per 100 g patty.
- **Energy:** Beyond Burger 3.0 LCA reports 46% less cumulative energy demand than beef (UMich 2018 LCA). Beef: ~40 MJ/kg → plant-based: ~22 MJ/kg. Central: 22 MJ/kg → 611 Wh per 100 g patty.

---

## 13) Drinking 1 litre of black coffee (drip/filter)

### Definition
One litre of brewed black filter/drip coffee. No milk, cream, sugar, or sweeteners.

### Functional unit
One litre of brewed black coffee.

### Include

- Coffee cultivation and processing (wet or dry processing, fermentation, drying — embedded in lifecycle CO2e source)
- Shipping and transport from origin to consuming country (embedded in lifecycle source)
- Roasting (embedded in lifecycle source)
- Packaging (embedded in lifecycle source)
- Brewing energy (electric drip coffee maker)
- Tap water used to brew the coffee (~1.1 L input per 1 L output)
- Blue-water freshwater consumption from coffee cultivation

### Exclude

- Milk, cream, sugar, syrups
- Mug or cup manufacturing
- Coffee machine manufacturing
- Café building overhead
- Warming plate energy after brewing

### Required assumptions resolved

- **Brewing method:** Electric drip/filter coffee maker (most common household method).
- **Coffee dose:** 60 g roasted coffee per litre (SCAA standard range: 55–65 g/L).
- **Brewing energy:** Central 80 Wh/L. Low 60 Wh; High 120 Wh.
- **CO2e source:** Multiple LCA studies synthesised: 8–20 kg CO2e/kg roasted coffee. Central 12 kg CO2e/kg.
- **Blue water source:** Hoekstra & Mekonnen 2012 — 140 L/kg roasted coffee (global average). Low 50 L/kg; High 200 L/kg.
- **Pre-ground vs whole bean:** Pre-ground assumed; grinding energy negligible and excluded.

---

## 14) Playing 2 hours of online multiplayer gaming on PlayStation 5

### Definition
A 2-hour online multiplayer gaming session on a PlayStation 5 console, displayed on a 50-inch LED television, connected via home WiFi.

### Functional unit
One 2-hour online multiplayer gaming session.

### Include

- Marginal electricity use of the PS5 console during active gameplay
- Marginal electricity use of the 50-inch LED display during gameplay
- Marginal home WiFi router contribution (same methodology as Netflix activity)
- Internet data transmission during the session (gameplay packets, telemetry, matchmaking)
- Online game backend infrastructure attributable to the session (dedicated game servers, matchmaking, anti-cheat, telemetry)
- Voice chat overhead where included in the representative scenario (included at low overhead level in central estimate)
- Amortized embodied digital infrastructure share, consistent with other activities

### Exclude

- Game download or patch/update data
- Console manufacturing
- Television manufacturing
- Router manufacturing
- Background downloads during the session

### Required assumptions resolved

- **PS5 power:** Central 120 W during typical online multiplayer gameplay (Digital Foundry measurements: 100–217 W). Low 80 W; High 200 W.
- **Display power:** Same 100 W central as Netflix activity (same 50-inch LED TV hardware assumption).
- **Session type:** Generic online multiplayer (not game-download or update session).
- **Gaming data transfer:** Central 100 MB/hr (0.1 GB/hr; 0.2 GB for 2h). Low 40 MB/hr; High 300 MB/hr.
- **Game server infrastructure:** Central 8 W server power per player (~16 Wh for 2h). Low 4 W; High 15 W.
- **Voice chat:** Included at low overhead in central estimate (bundled into data transfer estimate).

---

# Research requirements for the later analysis

When the calculations are eventually performed, the analysis must:

1. use multiple sources
2. prefer:
   - academic papers
   - official technical reports
   - sustainability and environmental reporting with clear methodology
   - credible industry engineering sources
3. for AI model usage where exact values are unavailable:
   - estimate from comparable systems
   - interpolate from published compute data, hardware assumptions, serving behavior, and inference literature
4. for social media hidden costs:
   - research several sources and make an educated estimate of:
     - behavioral tracking
     - analytics pipelines
     - recommendation systems
     - ad-tech overhead
     - storage, transcoding, and delivery architecture
5. make methodology explicit and avoid pretending that hidden backend costs are known exactly

# Methodological constraints

The eventual work must not:

- use simplistic folklore estimates without scrutiny
- assume provider marketing claims are complete operational truth
- omit hidden backend costs merely because they are hard to measure
- present exact-looking numbers without ranges
- mix incompatible methodologies across activities

The goal is not a perfect LCA. The goal is a good-enough, internally consistent, realistic comparative estimate with transparent assumptions.

# Additional methodological rules

- Use CO2e, not CO2.
- Use freshwater consumption, not withdrawal.
- Use average electricity mix unless the activity explicitly uses fuel.
- Use well-to-wheel for gasoline car emissions.
- Use explicit workload definitions for LLM, image, video, upload, and social-feed cases exactly as specified.
- Include small amortized training shares where specified.
- Use ranges and confidence notes; avoid false precision.

# Desired character of the final comparison

The final result should help answer:

- how these activities compare to each other in practice
- which resource dimension dominates for each activity
- how much hidden backend cost matters versus visible direct cost
- whether AI generation and social media use are trivial or nontrivial compared with everyday physical activities like short car travel

It should be realistic across all three resource types, not narrowly optimized around only one metric.
