# Data to reduce uncertainty

## Video gen API pricing

### Runway ML

1 second of 720p video price is $0.4.

```
Each generation you run in the Ruway API costs credits. Credits can be purchased for $0.01 per credit in the developer portal for an organization. Sales tax may apply depending on your location. Create an account to use the Runway API.

Video Generation Pricing
Model	Pricing
gen4.5	12 credits per second
gen4_turbo	5 credits per second
gen4_aleph	15 credits per second
gen3a_turbo	5 credits per second
act_two	5 credits per second
veo3	40 credits per second
veo3.1 (audio)	40 credits per second
veo3.1 (no audio)	20 credits per second
veo3.1_fast (audio)	15 credits per second
veo3.1_fast (no audio)	10 credits per second
```
Source: https://docs.dev.runwayml.com/guides/pricing/

### KlingAI

Kling-V3-Omni, pro x 1s x with video x no audio costs $0.168.

Source: https://klingai.com/global/dev/pricing

### Luma labs AI
Veo 3.1, 720p 1 second of video+audio costs 280 credits, which costs $0.84 on their Luma Pro monthly plan.

Source: https://lumalabs.ai/app and https://lumalabs.ai/pricing

## Meta 2023 Sustainability Report

Downloaded in `data/downloads/Meta_2025-Sustainability-Report_.pdf`, more interesting data in `data/downloads/Meta_2025-Environmental-Data-Index.pdf`.
I am not sure how to use it. Did not find `AI inference fraction; per-user compute`, but I did find this data in the latter pdf:
```
Market-Based Scope 1 and 2 Emissions (in metric tons CO2e/unit of key performance indicators)
GHG intensity per daily active person: 0.000015
```

## 	Netflix 2023/2024 ESG Report

### Energy consumption
Downloaded in `data/downloads/2024-Netflix-Environmental-Social-Governance-Report.pdf`.
Purchased Grid Electricity (MWh) in 2024: 158039.

### Streamed hours
Netflix subscribers streamed over 191 billion hours of content in 2025.
Source: https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2025 and https://mediabrief.com/netflix-crosses-95-billion-hours-streamed-in-h1-2025/#:~:text=Netflix%20crosses%2095%20billion%20hours%20streamed%20in,hits%2C%20and%20WWE%20fuel%20engagement%20%E2%80%BA%20Mediabrief.com.


## OpenAI API pricing (images)

From https://developers.openai.com/api/docs/guides/image-generation:
```
Calculating costs

Per-image output pricing is listed below. These tables cover output image generation only. You should still account for text and image input tokens when estimating the total cost of a request.

Model	
Quality

1024 x 1024	1024 x 1536	1536 x 1024
GPT Image 1.5

Low	$0.009	$0.013	$0.013
Medium	$0.034	$0.05	$0.05
High	$0.133	$0.2	$0.2
GPT Image Latest

Low	$0.009	$0.013	$0.013
Medium	$0.034	$0.05	$0.05
High	$0.133	$0.2	$0.2
GPT Image 1

Low	$0.011	$0.016	$0.016
Medium	$0.042	$0.063	$0.063
High	$0.167	$0.25	$0.25
GPT Image 1 Mini

Low	$0.005	$0.006	$0.006
Medium	$0.011	$0.015	$0.015
High	$0.036	$0.052	$0.052
Model	
Quality

1024 x 1024

1024 x 1792

1792 x 1024

DALL·E 3

Standard

$0.04

$0.08

$0.08

HD

$0.08

$0.12

$0.12

Model	
Quality

256 x 256

512 x 512

1024 x 1024

DALL·E 2	
Standard

$0.016

$0.018

$0.02

```

## Google Vertex AI image pricing

From https://cloud.google.com/vertex-ai/generative-ai/pricing

Imagen 3 Image generation $0.04 per image.

## NVIDIA H100 Product Carbon Footprint

From https://images.nvidia.com/aem-dam/Solutions/documents/HGX-H100-PCF-Summary.pdf:

`Our PCF determined that the carbon footprint from cradle-to-gate for one HGX H100 GPU baseboard is 1,312 kg CO2e.` 

## FAO GLEAM 3.0 beef emissions

From https://www.fao.org/4/i3461e/i3461e.pdf (Greenhouse gas emissions from ruminant supply chains, A global life cycle assessment)
Downloaded in `data/downloads/i3461e.pdf`:
`Emission intensity of beef at regional level show a great deal of diversity; ranging
from 14 kg CO2-eq/kg CW in Eastern Europe and the Russian Federation to 76 kg
CO2-eq/kg CW in South Asia`

From https://openknowledge.fao.org/server/api/core/bitstreams/5665da8b-0f77-4c2a-b987-1057d545e6ed/content
(Quantifying and mitigating greenhouse gas emissions from global aquaculture)
Downloaded in `data/downloads/ca7130en.pdf`:
In a graph: Suckler cattle meat 68kg CO2-eq/kg CW.
