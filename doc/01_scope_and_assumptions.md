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

1. A chat conversation of 10 messages with an LLM agent using a lightweight commercial model with medium effort
2. A chat conversation of 10 messages with an LLM agent using a current flagship commercial model with high effort
3. Generating one 2K-resolution image with Nano Banana 2 / Gemini 3.1 class image generation
4. Generating one 5-second video at 720p with Veo 3.1 class video generation
5. Uploading and storing one 2K-resolution image on a social media platform such as TikTok or Instagram
6. Uploading and storing one 5-second 720p video on a social media platform such as TikTok or Instagram
7. Scrolling a social media feed on a phone for 10 minutes, effectively watching 9 minutes of streamed video while skipping many videos and generating analytics and behavioral tracking data
8. Driving 5 kilometers in a small 5-seat gasoline car such as a Volkswagen or Toyota class vehicle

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

## 1) LLM conversation: lightweight model, medium effort

### Definition
A conversation consisting of 10 total chat messages with an LLM agent, including user and assistant turns, using a commercial lightweight model currently in real use from major providers such as OpenAI, Anthropic, or Google.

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
This conversation must include:

- 2 web-search tool usages total

### Token-budget requirement
The eventual analysis must define a concrete token budget for this workload:

- average input tokens per user turn
- average output tokens per assistant turn
- tool-related tokens and context
- any extra reasoning overhead associated with medium effort

It must choose a realistic concrete value, not leave this vague.

## 2) LLM conversation: flagship model, high effort

### Definition
A conversation consisting of 10 total chat messages with an LLM agent, using a current flagship commercial model from OpenAI, Anthropic, or Google.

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
This conversation must include:

- 2 web-search tool usages total

### Token-budget requirement
The eventual analysis must define a concrete token budget for this workload including:

- average input tokens per user turn
- average output tokens per assistant turn
- tool-related tokens and tool result context
- additional internal compute or inference overhead associated with high-effort reasoning

This should be specific enough that the workload can be estimated, even if exact hidden provider internals are not public.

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

## 5) Uploading and storing one 2K image on social media

### Definition
Upload one 2K-resolution image to a social media platform such as TikTok or Instagram and store it there for 1 year.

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

## 6) Uploading and storing one 5-second 720p video on social media

### Definition
Upload one 5-second 720p video to a social media platform such as TikTok or Instagram and store it there for 1 year.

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

## 7) Scrolling a social media feed for 10 minutes on phone

### Definition
A user scrolls a social media feed on a phone for 10 minutes.

Assume:

- total of 9 minutes of transmitted and decoded video playback
- 30 videos skipped after 2 seconds each
- autoplay resolution as typically delivered by platform behavior
- access-network assumption should use an average of Wi-Fi and mobile-network conditions, unless the later analysis finds it better to report both separately and then average them

### Include

- marginal phone power for 10 minutes of feed use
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
This activity is not just 10 minutes of video streaming. It explicitly includes the hidden platform machinery triggered by feed usage.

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
