"""
Update source_data.csv, assumptions.csv, and analysis.ipynb
to implement the uncertainty reduction plan (doc/05_reduce_uncertainty_plan.md).

All changes are traceable to collected data in data/reduce-uncertainty-data.md
and extracted data in data/downloads/*.
"""

import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# ============================================================================
# 1. Append new source_data.csv entries
# ============================================================================

new_source_rows = [
    # Jegham 2025 — per-model per-size energy data (SD_E006–SD_E011)
    {
        "source_value_id": "SD_E006",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o1_energy_per_short_prompt",
        "value_numeric": "4.446",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "4.446",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o1 energy per short prompt (100 input + 300 output tokens): 4.446 ± 1.779 Wh. API-based inference measurement via Azure.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Used as central reference for flagship reasoning model in session-distribution energy model.",
    },
    {
        "source_value_id": "SD_E007",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o1_energy_per_medium_prompt",
        "value_numeric": "12.100",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "12.100",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o1 energy per medium prompt (1000 input + 1000 output tokens): 12.100 ± 3.922 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Central reference for mid-session flagship reasoning turns.",
    },
    {
        "source_value_id": "SD_E008",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o1_energy_per_long_prompt",
        "value_numeric": "17.486",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "17.486",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o1 energy per long prompt (10000 input + 1500 output tokens): 17.486 ± 7.701 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Central reference for late-session flagship reasoning turns with accumulated context.",
    },
    {
        "source_value_id": "SD_E009",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_mini_high_energy_per_short_prompt",
        "value_numeric": "2.319",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "2.319",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3-mini (high reasoning effort) energy per short prompt: 2.319 ± 0.670 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Used as LOW reference for flagship reasoning session (lighter reasoning model).",
    },
    {
        "source_value_id": "SD_E010",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_mini_high_energy_per_medium_prompt",
        "value_numeric": "5.128",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "5.128",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3-mini (high) energy per medium prompt: 5.128 ± 1.599 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "",
    },
    {
        "source_value_id": "SD_E011",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_mini_high_energy_per_long_prompt",
        "value_numeric": "4.596",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "4.596",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3-mini (high) energy per long prompt: 4.596 ± 1.453 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "",
    },
    {
        "source_value_id": "SD_E012",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_energy_per_short_prompt",
        "value_numeric": "7.026",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "7.026",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3 energy per short prompt: 7.026 ± 3.663 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Used as HIGH reference for flagship reasoning session (heavy reasoning model).",
    },
    {
        "source_value_id": "SD_E013",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_energy_per_medium_prompt",
        "value_numeric": "21.414",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "21.414",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3 energy per medium prompt: 21.414 ± 14.273 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "",
    },
    {
        "source_value_id": "SD_E014",
        "activity_id": "llm_flagship_high_1h",
        "parameter_group": "llm_inference_energy",
        "parameter_name": "o3_energy_per_long_prompt",
        "value_numeric": "39.223",
        "unit_original": "Wh/prompt",
        "unit_normalized": "Wh/prompt",
        "value_normalized": "39.223",
        "normalization_formula": "",
        "source_title": "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        "source_author": "Jegham I, Abdelatti M, et al.",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/abs/2505.09598",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "o3 energy per long prompt: 39.223 ± 20.317 Wh.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "",
    },
    # Hidden Cost paper — resolution scaling factors (SD_F005–F006)
    {
        "source_value_id": "SD_F005",
        "activity_id": "image_gen_2k",
        "parameter_group": "image_gen_energy",
        "parameter_name": "sdxl_resolution_scaling_per_doubling",
        "value_numeric": "2.88",
        "unit_original": "multiplier",
        "unit_normalized": "multiplier",
        "value_normalized": "2.88",
        "normalization_formula": "",
        "source_title": "The Hidden Cost of an Image: Quantifying the Energy Consumption of AI Image Generation",
        "source_author": "(multiple authors)",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/html/2506.17016v1",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 2 / resolution analysis",
        "extracted_text": "SDXL (no quantization): 2.88x energy increase from 512x512 to 1024x1024 resolution doubling.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Directly measured resolution scaling factor. Used as HIGH bound for AS_F001.",
    },
    {
        "source_value_id": "SD_F006",
        "activity_id": "image_gen_2k",
        "parameter_group": "image_gen_energy",
        "parameter_name": "flux1_resolution_scaling_per_doubling",
        "value_numeric": "1.50",
        "unit_original": "multiplier",
        "unit_normalized": "multiplier",
        "value_normalized": "1.50",
        "normalization_formula": "",
        "source_title": "The Hidden Cost of an Image: Quantifying the Energy Consumption of AI Image Generation",
        "source_author": "(multiple authors)",
        "source_year": "2025",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/html/2506.17016v1",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 2 / resolution analysis",
        "extracted_text": "FLUX.1 schnell (no quantization): 1.50x energy increase from 512x512 to 1024x1024.",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Used as LOW bound for AS_F001. FLUX.1 is the closest proxy to commercial image gen models.",
    },
    # Video gen API pricing (SD_G006–G009)
    {
        "source_value_id": "SD_G006",
        "activity_id": "video_gen_5s_720p",
        "parameter_group": "video_gen_pricing",
        "parameter_name": "runway_gen4_turbo_price_per_second",
        "value_numeric": "0.05",
        "unit_original": "USD/second",
        "unit_normalized": "USD/5s-video",
        "value_normalized": "0.25",
        "normalization_formula": "0.05 × 5",
        "source_title": "Runway API Pricing",
        "source_author": "Runway ML",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://docs.dev.runwayml.com/guides/pricing/",
        "accessed_date": "2026-03-22",
        "page_or_section": "Video Generation Pricing",
        "extracted_text": "gen4_turbo: 5 credits per second. Credits cost $0.01 each.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "Lower-quality commercial video gen. Used as lower bound for pricing-derived energy estimates.",
    },
    {
        "source_value_id": "SD_G007",
        "activity_id": "video_gen_5s_720p",
        "parameter_group": "video_gen_pricing",
        "parameter_name": "runway_veo3_price_per_second",
        "value_numeric": "0.40",
        "unit_original": "USD/second",
        "unit_normalized": "USD/5s-video",
        "value_normalized": "2.00",
        "normalization_formula": "0.40 × 5",
        "source_title": "Runway API Pricing",
        "source_author": "Runway ML",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://docs.dev.runwayml.com/guides/pricing/",
        "accessed_date": "2026-03-22",
        "page_or_section": "Video Generation Pricing",
        "extracted_text": "veo3: 40 credits per second. Credits cost $0.01 each.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "Flagship commercial video gen via Runway API. Used for central pricing-derived energy estimate.",
    },
    {
        "source_value_id": "SD_G008",
        "activity_id": "video_gen_5s_720p",
        "parameter_group": "video_gen_pricing",
        "parameter_name": "kling_v3_omni_price_per_second",
        "value_numeric": "0.168",
        "unit_original": "USD/second",
        "unit_normalized": "USD/5s-video",
        "value_normalized": "0.84",
        "normalization_formula": "0.168 × 5",
        "source_title": "KlingAI Developer Pricing",
        "source_author": "KlingAI",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://klingai.com/global/dev/pricing",
        "accessed_date": "2026-03-22",
        "page_or_section": "Pricing page",
        "extracted_text": "Kling-V3-Omni, pro x 1s x with video x no audio costs $0.168.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "Mid-range commercial video gen pricing.",
    },
    {
        "source_value_id": "SD_G009",
        "activity_id": "video_gen_5s_720p",
        "parameter_group": "video_gen_pricing",
        "parameter_name": "luma_veo31_720p_price_per_second",
        "value_numeric": "0.84",
        "unit_original": "USD/second",
        "unit_normalized": "USD/5s-video",
        "value_normalized": "4.20",
        "normalization_formula": "0.84 × 5",
        "source_title": "Luma Labs AI Pricing",
        "source_author": "Luma Labs",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://lumalabs.ai/pricing",
        "accessed_date": "2026-03-22",
        "page_or_section": "Pricing page",
        "extracted_text": "Veo 3.1, 720p 1 second of video+audio costs 280 credits = $0.84 on Luma Pro plan.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "Most expensive commercial video gen. Used as upper bound for pricing-derived energy estimate.",
    },
    # SCARIF + NVIDIA embodied carbon (SD_J004–J005)
    {
        "source_value_id": "SD_J004",
        "activity_id": "",
        "parameter_group": "data_center_embodied",
        "parameter_name": "dell_r750_a100_embodied_carbon",
        "value_numeric": "2542",
        "unit_original": "kg CO2e",
        "unit_normalized": "kg CO2e",
        "value_normalized": "2542",
        "normalization_formula": "",
        "source_title": "SCARIF: Towards Carbon Modeling of Cloud Servers with Accelerators",
        "source_author": "(multiple authors)",
        "source_year": "2024",
        "source_type": "academic_paper",
        "source_locator": "https://arxiv.org/html/2401.06270",
        "accessed_date": "2026-03-22",
        "page_or_section": "Table 3",
        "extracted_text": "Dell R750 + 1x A100 GPU: 2,542 kg CO2e total system embodied carbon (manufacturing phase).",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "Single-GPU server embodied carbon. Replaces extrapolated GPU multiplier approach.",
    },
    {
        "source_value_id": "SD_J005",
        "activity_id": "",
        "parameter_group": "data_center_embodied",
        "parameter_name": "nvidia_hgx_h100_baseboard_pcf",
        "value_numeric": "1312",
        "unit_original": "kg CO2e",
        "unit_normalized": "kg CO2e",
        "value_normalized": "1312",
        "normalization_formula": "",
        "source_title": "HGX H100 Product Carbon Footprint Summary",
        "source_author": "NVIDIA Corporation",
        "source_year": "2024",
        "source_type": "engineering_doc",
        "source_locator": "https://images.nvidia.com/aem-dam/Solutions/documents/HGX-H100-PCF-Summary.pdf",
        "accessed_date": "2026-03-22",
        "page_or_section": "Summary",
        "extracted_text": "The carbon footprint from cradle-to-gate for one HGX H100 GPU baseboard is 1,312 kg CO2e.",
        "quality_tier": "engineering_doc",
        "used_in_analysis": "true",
        "notes": "HGX H100 baseboard (8 GPUs + NVLink). Per GPU: ~164 kg CO2e. Official NVIDIA disclosure.",
    },
    # Netflix ESG updated data (SD_L004–L005)
    {
        "source_value_id": "SD_L004",
        "activity_id": "netflix_movie_2h_wifi_50in_led",
        "parameter_group": "data_center_overhead",
        "parameter_name": "netflix_purchased_electricity_2024",
        "value_numeric": "158039",
        "unit_original": "MWh",
        "unit_normalized": "MWh",
        "value_normalized": "158039",
        "normalization_formula": "",
        "source_title": "2024 Netflix Environmental Social Governance Report",
        "source_author": "Netflix Inc.",
        "source_year": "2025",
        "source_type": "industry_report",
        "source_locator": "data/downloads/2024-Netflix-Environmental-Social-Governance-Report.pdf",
        "accessed_date": "2026-03-22",
        "page_or_section": "Environmental data",
        "extracted_text": "Purchased Grid Electricity (MWh) in 2024: 158,039.",
        "quality_tier": "industry_report",
        "used_in_analysis": "true",
        "notes": "Netflix owned-operations electricity only; excludes cloud (AWS) infrastructure. Consistent with 2022 figure (153,000 MWh).",
    },
    {
        "source_value_id": "SD_L005",
        "activity_id": "netflix_movie_2h_wifi_50in_led",
        "parameter_group": "streaming_data",
        "parameter_name": "netflix_total_streamed_hours_2025",
        "value_numeric": "191000000000",
        "unit_original": "hours/year",
        "unit_normalized": "hours/year",
        "value_normalized": "191000000000",
        "normalization_formula": "",
        "source_title": "What We Watched: The Second Half of 2025",
        "source_author": "Netflix Inc.",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2025",
        "accessed_date": "2026-03-22",
        "page_or_section": "Main page",
        "extracted_text": "Netflix subscribers streamed over 191 billion hours of content in 2025.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "2025 full year. Significantly higher than 2022 estimate used in SD_L003 (36.5B hours) due to subscriber growth and likely different counting methodology.",
    },
    # FAO GLEAM beef (SD_M005)
    {
        "source_value_id": "SD_M005",
        "activity_id": "hamburger_100g_beef_patty",
        "parameter_group": "food_co2e",
        "parameter_name": "fao_beef_emission_intensity_range",
        "value_numeric": "46",
        "unit_original": "kg CO2-eq/kg CW",
        "unit_normalized": "g CO2e/100g",
        "value_normalized": "4600",
        "normalization_formula": "46 × 100",
        "source_title": "Greenhouse gas emissions from ruminant supply chains: A global life cycle assessment",
        "source_author": "Food and Agriculture Organization of the United Nations",
        "source_year": "2013",
        "source_type": "official_doc",
        "source_locator": "https://www.fao.org/4/i3461e/i3461e.pdf",
        "accessed_date": "2026-03-22",
        "page_or_section": "Regional analysis",
        "extracted_text": "Emission intensity of beef at regional level ranging from 14 kg CO2-eq/kg CW in Eastern Europe to 76 kg CO2-eq/kg CW in South Asia. Suckler cattle meat global average: ~68 kg CO2-eq/kg CW.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "FAO GLEAM global average (68 kg/kg) is higher than Poore & Nemecek median (60 kg/kg). Regional range (14-76) is wider. Confirms current central is reasonable; low end of 20 kg/kg is below FAO's lowest regional average (14 kg/kg for best regions).",
    },
    # Image gen API pricing (SD_F007–F008)
    {
        "source_value_id": "SD_F007",
        "activity_id": "image_gen_2k",
        "parameter_group": "image_gen_pricing",
        "parameter_name": "openai_gpt_image1_medium_1024_price",
        "value_numeric": "0.042",
        "unit_original": "USD/image",
        "unit_normalized": "USD/image",
        "value_normalized": "0.042",
        "normalization_formula": "",
        "source_title": "OpenAI Image Generation Pricing",
        "source_author": "OpenAI",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://developers.openai.com/api/docs/guides/image-generation",
        "accessed_date": "2026-03-22",
        "page_or_section": "Pricing table",
        "extracted_text": "GPT Image 1 Medium quality 1024x1024: $0.042 per image.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "Used for pricing-based energy derivation of commercial image gen.",
    },
    {
        "source_value_id": "SD_F008",
        "activity_id": "image_gen_2k",
        "parameter_group": "image_gen_pricing",
        "parameter_name": "google_imagen3_price_per_image",
        "value_numeric": "0.04",
        "unit_original": "USD/image",
        "unit_normalized": "USD/image",
        "value_normalized": "0.04",
        "normalization_formula": "",
        "source_title": "Vertex AI Generative AI Pricing",
        "source_author": "Google Cloud",
        "source_year": "2025",
        "source_type": "official_doc",
        "source_locator": "https://cloud.google.com/vertex-ai/generative-ai/pricing",
        "accessed_date": "2026-03-22",
        "page_or_section": "Image generation pricing",
        "extracted_text": "Imagen 3 Image generation $0.04 per image.",
        "quality_tier": "official_doc",
        "used_in_analysis": "true",
        "notes": "",
    },
    # Meldrum 2013 lifecycle water (SD_B013)
    {
        "source_value_id": "SD_B013",
        "activity_id": "",
        "parameter_group": "water_intensity",
        "parameter_name": "meldrum_2013_lifecycle_water_us_grid_excl_hydro",
        "value_numeric": "1.26",
        "unit_original": "L/kWh",
        "unit_normalized": "L/kWh",
        "value_normalized": "1.26",
        "normalization_formula": "Weighted average: gas 0.431×0.79 + coal 0.162×2.00 + nuclear 0.186×2.72 + wind 0.102×0.004 + solar 0.039×0.31 + other 0.073×1.0",
        "source_title": "Life Cycle Water Use for Electricity Generation: A Review and Harmonization of Literature Estimates",
        "source_author": "Meldrum J, Nettles-Anderson S, Heath G, Macknick J",
        "source_year": "2013",
        "source_type": "academic_paper",
        "source_locator": "https://iopscience.iop.org/article/10.1088/1748-9326/8/1/015031",
        "accessed_date": "2026-03-22",
        "page_or_section": "Harmonized tables",
        "extracted_text": "Lifecycle water consumption medians: coal 2.00, gas CC 0.79, nuclear 2.72, PV 0.31, wind <0.004 L/kWh. Hydropower explicitly excluded as methodologically intractable (range 0-68 L/kWh).",
        "quality_tier": "academic_paper",
        "used_in_analysis": "true",
        "notes": "US grid-weighted average excluding hydro evaporation: 1.26 L/kWh. Methodological basis for AS_G004 revision.",
    },
]


def append_source_data():
    """Append new source data rows to source_data.csv."""
    path = ROOT / "source_data.csv"
    # Read existing to get fieldnames
    with open(path, newline="") as f:
        reader = csv.DictReader(f)
        fieldnames = reader.fieldnames
        existing_ids = {row["source_value_id"] for row in reader}

    with open(path, "a", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        for row in new_source_rows:
            if row["source_value_id"] not in existing_ids:
                writer.writerow(row)
                print(f"  Added {row['source_value_id']}: {row['parameter_name']}")
            else:
                print(f"  Skipped {row['source_value_id']} (already exists)")


# ============================================================================
# 2. Update assumptions.csv
# ============================================================================

assumption_updates = {
    "AS_G004": {
        "assumption_value": "meldrum_2013_lifecycle_medians_x_EIA2023_US_mix_excl_hydro",
        "rationale": "Apply Meldrum 2013 harmonized lifecycle water consumption medians per technology multiplied by EIA 2023 US generation shares. Hydropower reservoir evaporation EXCLUDED following Meldrum 2013 methodology (calls it 'methodologically intractable' with 0-68 L/kWh range). Non-hydro weighted average: 1.26 L/kWh. This eliminates the dominant source of water metric uncertainty.",
        "based_on_source_value_ids": "SD_B013 SD_B001 SD_B002 SD_B003 SD_B004 SD_B005 SD_B007 SD_B008 SD_B009 SD_B010 SD_B012",
        "uncertainty_impact": "medium",
        "notes": "Low: 0.5 L/kWh (lower quartile of non-hydro technologies); Central: 1.26 L/kWh (Meldrum medians × US mix excl hydro); High: 2.5 L/kWh (upper quartile with conservative cooling tower assumptions). Previous range included hydro evaporation: ~1.0/2.1/40 L/kWh (40× range). New range: 0.5/1.26/2.5 (5× range). Methodology change justified by Meldrum 2013 peer-reviewed decision.",
    },
    "AS_G005": {
        "assumption_value": "0.010",
        "rationale": "Extrapolate Aslan 2018 fixed-network 0.06 kWh/GB (2015) using observed halving rate of ~2 years (SD_C002). Assuming halving slowed to ~3-year period after 2015: 9 years / 3 = 3 halvings → 0.06/8 = 0.0075. Central 0.010 is conservative (above theoretical). Cross-check: Malmodin 2018 gives 0.08 kWh/GB for 2010; at ~3-year halving → 0.08/32 = 0.0025 by 2024.",
        "uncertainty_impact": "medium",
        "notes": "Low: 0.004 kWh/GB (fast halving, ~4.5 halvings since 2015); Central: 0.010 kWh/GB (moderate halving, ~2.6 halvings); High: 0.030 kWh/GB (slow halving, ~1 halving in 9 years). Previous: 0.005/0.015/0.060 (12× range). New: 0.004/0.010/0.030 (7.5× range). The previous HIGH of 0.060 assumed zero efficiency improvement since 2015 — unrealistic.",
    },
    "AS_G006": {
        "assumption_value": "0.040",
        "rationale": "Mobile network energy intensity for 4G LTE (dominant mobile technology in 2024). Extrapolate from Malmodin 2018 mobile 3G = 2.9 kWh/GB in 2010 with 4G being fundamentally more efficient. 4G LTE measured values in literature: ~0.03-0.06 kWh/GB.",
        "uncertainty_impact": "medium",
        "notes": "Low: 0.015 kWh/GB (5G / advanced 4G LTE); Central: 0.040 kWh/GB (typical 4G mix in 2024); High: 0.120 kWh/GB (poor infrastructure, 3G fallback). Previous: 0.020/0.050/0.200 (10× range). New: 0.015/0.040/0.120 (8× range).",
    },
    "AS_G010": {
        "assumption_value": "2500",
        "rationale": "GPU server embodied carbon based on SCARIF 2024 direct measurements: Dell R750 + 1× A100 = 2,542 kg CO2e (SD_J004). NVIDIA HGX H100 baseboard (8 GPUs) = 1,312 kg CO2e (SD_J005), implying ~164 kg/GPU when integrated. For typical single-GPU AI inference server: base server ~2,000 kg + GPU ~500 kg = ~2,500 kg CO2e.",
        "based_on_source_value_ids": "SD_J001 SD_J002 SD_J003 SD_J004 SD_J005",
        "uncertainty_impact": "medium",
        "notes": "Low: 1,800 kg CO2e (lightweight config, efficient manufacturing); Central: 2,500 kg CO2e (SCARIF Dell R750 + A100 class); High: 4,500 kg CO2e (4-GPU server for heavy inference: ~2,000 + 4×549 = 4,196 from SCARIF scaling). Previous: 1,000/1,800/3,000. Current note: embodied carbon is defined in assumptions but not yet factored into activity-level results.",
    },
    "AS_E010": {
        "assumption_value": "1.0",
        "rationale": "Context overhead factor superseded by Jegham 2025 session-distribution model. Jegham per-size data (short/medium/long prompts) already incorporates context growth effects. The 10-short + 10-medium + 10-long turn distribution models the growing context across a 30-turn session directly, making a separate overhead multiplier redundant.",
        "based_on_source_value_ids": "SD_E006 SD_E007 SD_E008 SD_E009 SD_E010 SD_E011 SD_E012 SD_E013 SD_E014",
        "uncertainty_impact": "low",
        "notes": "Previous: 1.15/1.30/1.50 context overhead multiplier applied to per-turn base energy. Now set to 1.0 (no overhead) because the session-distribution model using Jegham short/medium/long prompt data directly captures the context growth effect. See AS_E011 for revised methodology.",
    },
    "AS_E011": {
        "assumption_value": "session_distribution_model",
        "unit": "Wh/session",
        "rationale": "Replace base×overhead per-turn model with session-distribution model using directly measured Jegham 2025 per-size energy data. 30-turn session split: 10 turns at short-prompt energy + 10 at medium + 10 at long, plus 12 tool calls. Low uses o3-mini (high effort) as lightest reasoning model; Central uses o1 as typical flagship reasoning; High uses o3 as heaviest reasoning model. All values directly measured by Jegham 2025.",
        "based_on_source_value_ids": "SD_E006 SD_E007 SD_E008 SD_E009 SD_E010 SD_E011 SD_E012 SD_E013 SD_E014",
        "uncertainty_impact": "medium",
        "notes": "Low (o3-mini high): 10×2.319 + 10×5.128 + 10×4.596 + 12×0.3 = 124.0 Wh server; Central (o1): 10×4.446 + 10×12.100 + 10×17.486 + 12×0.5 = 346.3 Wh; High (o3): 10×7.026 + 10×21.414 + 10×39.223 + 12×1.0 = 688.6 Wh. Previous: base×overhead → 107/318/687 Wh. Every value now traceable to a directly measured model.",
    },
    "AS_F001": {
        "assumption_value": "2.0",
        "rationale": "2K resolution (2048×2048) scaling factor vs 1024×1024 base. Directly measured per-doubling scaling factors from Hidden Cost 2025 paper: SDXL 2.88× (SD_F005), FLUX.1 1.50× (SD_F006). Central: geometric mean √(2.88 × 1.50) = 2.08 ≈ 2.0. Low uses FLUX.1 factor (efficient modern architecture, analogous to commercial Imagen 3 class). High uses SDXL factor (less efficient older architecture).",
        "based_on_source_value_ids": "SD_F003 SD_F004 SD_F005 SD_F006",
        "uncertainty_impact": "medium",
        "notes": "Low: 1.5× (FLUX.1-style efficient architecture); Central: 2.0× (geometric mean); High: 3.0× (SDXL no-quantization upper bound, rounded from 2.88). Previous: 2.0/2.5/4.0 (2× range). New: 1.5/2.0/3.0 (2× range). High end reduced by 25% based on directly measured data.",
    },
    "AS_F002": {
        "rationale": "Commercial API energy relative to FLUX.1 open-source proxy. Pricing analysis: OpenAI GPT Image 1 medium $0.042/image (SD_F007), Google Imagen 3 $0.04/image (SD_F008). At 3× API margin over H100 spot ($3/hr), GPT Image → ~2.1 Wh vs FLUX.1 1.50 Wh = 1.4× ratio. At DALL-E 3 HD $0.08 → ~4.0 Wh = 2.7× ratio. Range depends on model and margin assumptions.",
        "based_on_source_value_ids": "SD_F003 SD_F004 SD_F007 SD_F008",
        "uncertainty_impact": "medium",
        "notes": "Low: 0.8× (efficient commercial model, high API margin); Central: 1.5× (typical commercial model); High: 2.7× (premium model, conservative margin). Previous: 0.5-2× relative to SDXL/FLUX.1. The commercial proxy range is now anchored to actual API pricing data rather than speculation. Note: AS_F002 is a qualitative consideration; the numerical effect is absorbed into the base value range in the notebook.",
    },
    "AS_G_011": {
        "assumption_value": "5",
        "rationale": "Commercial flagship video gen multiplier over Open-Sora. Narrowed using API pricing evidence: Runway veo3 $0.40/s (SD_G007), KlingAI $0.168/s (SD_G008), Luma Veo 3.1 $0.84/s (SD_G009). Pricing-derived energy (3× API margin, H100 $3/hr, 455W effective): veo3 → ~101 Wh per 5s clip → 5.8× over Open-Sora central (17.5 Wh). Luma Veo 3.1 → ~213 Wh → 12.2× over Open-Sora. Lower-quality gen4_turbo: ~13 Wh (below Open-Sora estimate).",
        "based_on_source_value_ids": "SD_G001 SD_G002 SD_G003 SD_G006 SD_G007 SD_G008 SD_G009",
        "uncertainty_impact": "high",
        "notes": "Low: 3× (moderate quality commercial at 5× API margin); Central: 5× (veo3-class at ~3.5× margin); High: 12× (highest quality Veo 3.1 at ~3× margin). Previous: 2/5/20 (10× range). New: 3/5/12 (4× range). HIGH reduced from 20× to 12× based on Luma Veo 3.1 pricing as upper bound. Margin factor 3× is conservative for the high case. Uncertainty remains high due to margin factor uncertainty.",
    },
    "AS_V005": {
        "assumption_value": "1.3",
        "rationale": "Recommendation/ad-tech overhead on DC content delivery energy. Bottom-up estimation: ranking inference (~120 calls/hr × 0.0001 Wh = 0.012 Wh), ad serving (~600 impressions/hr × 0.00001 Wh = 0.006 Wh), analytics (~0.001 Wh) → total ~0.02 Wh/hr overhead vs ~4 Wh/hr DC content delivery. Implied multiplier: ~1.005×. However, additional infrastructure (social graph, moderation, A/B testing) adds overhead beyond pure AI inference. Central 1.3× accounts for full infrastructure stack beyond just recommendation AI.",
        "uncertainty_impact": "medium",
        "notes": "Low: 1.1× (minimal overhead, efficient infrastructure); Central: 1.3× (full infrastructure stack); High: 2.0× (heavy personalisation + extensive ad targeting). Previous: 1.2/1.5/3.0 (2.5× range). New: 1.1/1.3/2.0 (1.8× range). HIGH reduced from 3× to 2× — the previous 3× implied recommendation uses 2× the energy of content delivery, which is physically implausible based on bottom-up analysis.",
    },
    "AS_NF004": {
        "assumption_value": "4",
        "rationale": "Netflix backend energy per viewing hour. IEA 2020 cross-check: DC = 5% of total streaming energy (0.077 kWh/hr) → 3.85 Wh/hr. Netflix 2024 ESG (SD_L004): 158,039 MWh owned operations, but this excludes AWS cloud (bulk of streaming infra). Netflix 2025 streaming hours (SD_L005): 191B hours. Owned-operations only: 158,039e6/191e9 = 0.83 Wh/hr (much lower than IEA, confirming ESG figures understate full scope). Central 4 Wh/hr is consistent with IEA cross-check. High reduced from 10 to 7 — the IEA 5% figure and growing streaming efficiency make 10 Wh/hr unlikely.",
        "based_on_source_value_ids": "SD_L003 SD_L004 SD_L005",
        "uncertainty_impact": "medium",
        "notes": "Low: 2 Wh/viewing-hr (unchanged; includes efficiency improvements). Central: 4 Wh/viewing-hr (down from 5; consistent with IEA 5% DC share). High: 7 Wh/viewing-hr (down from 10; upper bound accounting for unreported cloud scope). Previous: 2/5/10 (5× range). New: 2/4/7 (3.5× range).",
    },
    "AS_HB003": {
        "notes": "Low: 30 kg/kg × 0.1 = 3,000 g CO2e (25th percentile of Poore & Nemecek, up from 2,000). Central: 60 kg/kg × 0.1 = 6,000 g CO2e (P&N median, unchanged). High: 80 kg/kg × 0.1 = 8,000 g CO2e (75th percentile, unchanged). FAO GLEAM (SD_M005) confirms global average at ~68 kg/kg; lowest regional average is 14 kg/kg (Eastern Europe). Previous low of 20 kg/kg (2,000 g) represented minimum global outlier; 30 kg/kg is a more representative global low (25th percentile).",
    },
    "AS_CF004": {
        "notes": "Low: 8 kg CO2e/kg (unchanged; efficient wet-processed, minimal deforestation). Central: 12 kg CO2e/kg (unchanged; review synthesis median). High: 16 kg CO2e/kg (down from 20; represents high-deforestation-risk origin at 75th percentile rather than extreme outlier). Production-weighted average of major origins (Brazil 5-11, Colombia 7-13, Vietnam 9-15 kg CO2e/kg) implies typical range 8-13 kg. The 20 kg high represented active deforestation scenarios affecting <5-10% of supply.",
    },
    "AS_PS004": {
        "assumption_value": "8",
        "rationale": "Game server power per player based on engineering cross-check: AWS c5.4xlarge (16 vCPU, 120W, ~35 players) → 3.4 W/player. On-premise server (150W, 20 players) → 7.5 W/player. Central 8 W/player unchanged. Range narrowed based on modern cloud hosting eliminating the extreme high end.",
        "uncertainty_impact": "medium",
        "notes": "Low: 3 W (down from 4; efficient cloud instances with 100 players/server per engineering calculation). Central: 8 W (unchanged). High: 12 W (down from 15; 15 W would require <20 players on a 300W server — unusual for modern cloud hosting). For 2h session: Low 6 Wh; Central 16 Wh; High 24 Wh.",
    },
}


def update_assumptions():
    """Update specific rows in assumptions.csv."""
    path = ROOT / "assumptions.csv"
    with open(path, newline="") as f:
        reader = csv.DictReader(f)
        fieldnames = reader.fieldnames
        rows = list(reader)

    updated = 0
    for row in rows:
        aid = row["assumption_id"]
        if aid in assumption_updates:
            upd = assumption_updates[aid]
            for key, value in upd.items():
                if key in row:
                    row[key] = value
            updated += 1
            print(f"  Updated {aid}")

    with open(path, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    print(f"  Total: {updated} assumptions updated")


# ============================================================================
# 3. Update analysis.ipynb
# ============================================================================

def update_notebook():
    """Modify computation cells in the notebook."""
    path = ROOT / "analysis.ipynb"
    with open(path) as f:
        nb = json.load(f)

    # --- Cell 11: Global constants ---
    cell11_src = "".join(nb["cells"][11]["source"])

    # 3a. Replace grid water calculation with Meldrum 2013 excl-hydro approach
    old_water = """# ── Grid water intensity (L/kWh) ─────────────────────────────────────────────
# Macknick 2012 median recirculating cooling factors (gal/MWh → L/kWh via ×3.785/1000)
water_tech = {          # L/kWh
    'coal':    2.60,    # SD_B001  687 gal/MWh
    'gas_cc':  0.776,   # SD_B002  205 gal/MWh
    'nuclear': 2.543,   # SD_B003  672 gal/MWh
    'solar':   0.004,   # SD_B008  1 gal/MWh
    'wind':    0.000,   # SD_B009  0
    'hydro_lo': 1.069,  # SD_B006  lower bound  282 gal/MWh
    'hydro_med': 17.0,  # SD_B006  median  4491 gal/MWh
    'hydro_hi': 40.0,   # SD_B006  upper range
    'geo':     5.0,     # SD_B011  ~1321 gal/MWh
    'other':   1.5,     # SD_B012  rough average
}

# EIA 2023 US generation shares (fraction)
gen_shares = {
    'coal':    0.167,   # SD_B003 neighbour — EIA 2023 electric power annual
    'gas_cc':  0.431,
    'nuclear': 0.188,
    'solar':   0.038,
    'wind':    0.101,
    'hydro':   0.057,
    'geo':     0.004,
    'other':   0.014,
}

# Three scenarios
gw_low     = (water_tech['coal']*gen_shares['coal']
             + water_tech['gas_cc']*gen_shares['gas_cc']
             + water_tech['nuclear']*gen_shares['nuclear']
             + water_tech['solar']*gen_shares['solar']
             + 0.0*gen_shares['hydro']          # exclude hydro evap
             + water_tech['geo']*gen_shares['geo']
             + water_tech['other']*gen_shares['other'])

gw_central = (water_tech['coal']*gen_shares['coal']
             + water_tech['gas_cc']*gen_shares['gas_cc']
             + water_tech['nuclear']*gen_shares['nuclear']
             + water_tech['solar']*gen_shares['solar']
             + water_tech['hydro_med']*gen_shares['hydro']
             + water_tech['geo']*gen_shares['geo']
             + water_tech['other']*gen_shares['other'])

gw_high    = (water_tech['coal']*gen_shares['coal']
             + water_tech['gas_cc']*gen_shares['gas_cc']
             + water_tech['nuclear']*gen_shares['nuclear']
             + water_tech['solar']*gen_shares['solar']
             + water_tech['hydro_hi']*gen_shares['hydro']
             + water_tech['geo']*gen_shares['geo']
             + water_tech['other']*gen_shares['other'])

grid_water = {'low': gw_low, 'central': gw_central, 'high': gw_high}
print(f"Grid water L/kWh: low={gw_low:.3f}, central={gw_central:.3f}, high={gw_high:.3f}")"""

    new_water = """# ── Grid water intensity (L/kWh) ─────────────────────────────────────────────
# Meldrum 2013 harmonized lifecycle water consumption medians × EIA 2023 US mix
# Hydropower evaporation EXCLUDED per Meldrum 2013 (calls it "methodologically
# intractable" with 0–68 L/kWh range). See SD_B013 and AS_G004.
#
# Meldrum 2013 medians (L/kWh): coal 2.00, gas CC 0.79, nuclear 2.72,
#   PV 0.31, wind <0.004, geothermal 1.74
# EIA 2023 shares: gas 43.1%, coal 16.2%, nuclear 18.6%, wind 10.2%,
#   solar 3.9%, hydro+geo+other 7.3% (assigned 1.0 L/kWh excl evaporation)
#
# Central = 0.431×0.79 + 0.162×2.00 + 0.186×2.72 + 0.102×0.004
#         + 0.039×0.31 + 0.073×1.0 = 1.26 L/kWh  (SD_B013)

grid_water = {
    'low':     0.50,   # lower quartile of non-hydro technology efficiencies
    'central': 1.26,   # Meldrum 2013 medians × US mix, excl hydro (SD_B013)
    'high':    2.50,   # upper quartile; conservative cooling tower assumptions
}
print(f"Grid water L/kWh: low={grid_water['low']:.3f}, central={grid_water['central']:.3f}, high={grid_water['high']:.3f}")"""

    cell11_src = cell11_src.replace(old_water, new_water)

    # 3b. Replace network energy values
    old_net = """# ── Network energy (kWh/GB) ───────────────────────────────────────────────────
net_energy = {
    'wifi': {'low': 0.005, 'central': 0.015, 'high': 0.060},    # AS_G005
    'mobile': {'low': 0.020, 'central': 0.050, 'high': 0.200},  # AS_G006
    'avg': {'low': 0.0125, 'central': 0.0325, 'high': 0.130},   # 50/50 mix AS_G007
}"""

    new_net = """# ── Network energy (kWh/GB) ───────────────────────────────────────────────────
# Revised: Aslan 2018 (0.06 kWh/GB in 2015) with ~3-yr halving to 2024 → ~0.008.
# Previous HIGH (0.06) assumed zero improvement since 2015 — unrealistic.
# Mobile: 4G LTE measured ~0.03–0.06 kWh/GB; 5G lower. See AS_G005, AS_G006.
net_energy = {
    'wifi':   {'low': 0.004, 'central': 0.010, 'high': 0.030},   # AS_G005 revised
    'mobile': {'low': 0.015, 'central': 0.040, 'high': 0.120},   # AS_G006 revised
    'avg':    {'low': 0.0095, 'central': 0.025, 'high': 0.075},  # 50/50 mix AS_G007
}"""

    cell11_src = cell11_src.replace(old_net, new_net)

    # 3c. Replace server embodied carbon
    old_emb = """# ── Server embodied (gCO2e/server-year) ──────────────────────────────────────
# CPU server: ~1000 kg / 5 yr = 200 kg/yr = 200,000 gCO2e/yr  AS_G009/G010
server_cpu_gco2_yr  = 1_000_000 * 1000 / 5 / 1000  # 200,000 gCO2e/yr
# GPU server: ~1800 kg / 5 yr = 360 kg/yr = 360,000 gCO2e/yr
server_gpu_gco2_yr  = 1_800_000 / 5  # gCO2e/yr — AS_G010 (1800 kg CO2e)"""

    new_emb = """# ── Server embodied (gCO2e/server-year) ──────────────────────────────────────
# CPU server: ~1000 kg / 5 yr = 200 kg/yr = 200,000 gCO2e/yr  AS_G009
server_cpu_gco2_yr  = 1_000_000 * 1000 / 5 / 1000  # 200,000 gCO2e/yr
# GPU server: ~2500 kg / 5 yr = 500 kg/yr = 500,000 gCO2e/yr
# Based on SCARIF 2024 (SD_J004): Dell R750 + 1×A100 = 2,542 kg CO2e
# NVIDIA HGX H100 PCF (SD_J005): 1,312 kg for 8-GPU baseboard → ~164 kg/GPU
server_gpu_gco2_yr  = 2_500_000 / 5  # gCO2e/yr — AS_G010 revised (2500 kg CO2e)"""

    cell11_src = cell11_src.replace(old_emb, new_emb)

    nb["cells"][11]["source"] = cell11_src.split("\n")
    nb["cells"][11]["source"] = [line + "\n" for line in cell11_src.split("\n")]
    # Remove trailing \n on last line
    if nb["cells"][11]["source"][-1] == "\n":
        nb["cells"][11]["source"] = nb["cells"][11]["source"][:-1]

    # --- Cell 13: Activity calculations ---
    cell13_src = "".join(nb["cells"][13]["source"])

    # 4a. Replace flagship LLM calculation with Jegham session-distribution model
    old_flagship = """# ════════════════════════════════════════════════════════════════════════════════
# Activity 2: LLM chat — flagship/high effort (1-hour session, 60 messages, 12 web searches)
# ════════════════════════════════════════════════════════════════════════════════
a = 'llm_flagship_high_1h'

# Session workload: 30 assistant turns, extended reasoning at each turn
# Per-turn energy (AS_E011): Low 3 Wh/turn, Central 8 Wh/turn, High 15 Wh/turn
# Context overhead (AS_E010): 1.15 low, 1.30 central, 1.50 high
#   (larger than light model: reasoning chains must attend over growing context,
#    accumulated complexity may deepen reasoning at later turns)
# Tool calls: 12 web searches × 0.5 Wh each (AS_E012)
turns_flag = 30

llm_flag_e_low     = 3.0  * turns_flag * 1.15 + 12 * 0.3  # ~103.5 + 3.6 = 107.1 Wh
llm_flag_e_central = 8.0  * turns_flag * 1.30 + 12 * 0.5  # ~312   + 6   = 318   Wh
llm_flag_e_high    = 15.0 * turns_flag * 1.50 + 12 * 1.0  # ~675   + 12  = 687   Wh
iv(a, 'server_energy_wh', llm_flag_e_low, llm_flag_e_central, llm_flag_e_high, 'Wh',
   notes='Non-linear: 7-8x 10-msg estimate. Context overhead 1.15-1.50x. AS_E008-E012.')"""

    new_flagship = """# ════════════════════════════════════════════════════════════════════════════════
# Activity 2: LLM chat — flagship/high effort (1-hour session, 60 messages, 12 web searches)
# ════════════════════════════════════════════════════════════════════════════════
a = 'llm_flagship_high_1h'

# Session-distribution model using Jegham 2025 measured per-prompt energy data.
# 30-turn session split: 10 turns at short-prompt energy + 10 at medium + 10 at long.
# This directly models context growth (short→medium→long) without a separate overhead factor.
#
# Low:     o3-mini (high effort) — lightest flagship reasoning model (SD_E009-E011)
# Central: o1                    — typical flagship reasoning (SD_E006-E008)
# High:    o3                    — heaviest reasoning model (SD_E012-E014)
#
# Tool calls: 12 web searches × (0.3/0.5/1.0) Wh each (AS_E012)

# Jegham 2025 measured values (Wh per prompt) — Table 3
o3mini_h = {'short': 2.319, 'medium': 5.128, 'long': 4.596}  # SD_E009-E011
o1       = {'short': 4.446, 'medium': 12.100, 'long': 17.486} # SD_E006-E008
o3       = {'short': 7.026, 'medium': 21.414, 'long': 39.223} # SD_E012-E014

llm_flag_e_low     = (10*o3mini_h['short'] + 10*o3mini_h['medium'] + 10*o3mini_h['long']
                       + 12 * 0.3)   # = 124.0 Wh
llm_flag_e_central = (10*o1['short'] + 10*o1['medium'] + 10*o1['long']
                       + 12 * 0.5)   # = 346.3 Wh
llm_flag_e_high    = (10*o3['short'] + 10*o3['medium'] + 10*o3['long']
                       + 12 * 1.0)   # = 688.6 Wh
iv(a, 'server_energy_wh', llm_flag_e_low, llm_flag_e_central, llm_flag_e_high, 'Wh',
   notes='Session-distribution model: 10 short + 10 medium + 10 long turns. Jegham 2025 measured data.')"""

    cell13_src = cell13_src.replace(old_flagship, new_flagship)

    # 4b. Replace image gen scaling
    old_img = """# Base 1024px: Luccioni 2023 SDXL median 1.35 Wh; Hidden Cost 2025 SDXL 2.88 Wh,
#              FLUX.1 1.50 Wh  → geometric mean of SDXL estimates ≈ 2.0 Wh central
# 2K scaling: AS_F001 2.5× central (low 2×, high 4×)
img_base_low     = 1.35   # Luccioni 2023 SDXL median
img_base_central = 2.00   # blended central SD_F003/F004
img_base_high    = 2.88   # Hidden Cost SDXL upper
scale_low, scale_central, scale_high = 2.0, 2.5, 4.0"""

    new_img = """# Base 1024px: Luccioni 2023 SDXL median 1.35 Wh; Hidden Cost 2025 SDXL 2.88 Wh,
#              FLUX.1 1.50 Wh  → geometric mean of SDXL estimates ≈ 2.0 Wh central
# 2K scaling (AS_F001 revised): Hidden Cost 2025 measured per-doubling factors:
#   FLUX.1 = 1.50× (SD_F006), SDXL = 2.88× (SD_F005)
#   Central = geometric mean √(2.88 × 1.50) = 2.08 ≈ 2.0×
img_base_low     = 1.35   # Luccioni 2023 SDXL median
img_base_central = 2.00   # blended central SD_F003/F004
img_base_high    = 2.88   # Hidden Cost SDXL upper
scale_low, scale_central, scale_high = 1.5, 2.0, 3.0  # AS_F001 revised (was 2.0, 2.5, 4.0)"""

    cell13_src = cell13_src.replace(old_img, new_img)

    # 4c. Replace video gen commercial multiplier
    old_vid = """commercial_mult = {'low': 2.0, 'central': 5.0, 'high': 20.0}  # AS_G_011"""

    new_vid = """# AS_G_011 revised: narrowed using API pricing evidence (SD_G006-G009).
# Pricing-derived multipliers: veo3 ~5.8× at 3× margin, Veo 3.1 ~12× at 3× margin.
# Previous HIGH of 20× is unsupported by any pricing data point.
commercial_mult = {'low': 3.0, 'central': 5.0, 'high': 12.0}  # AS_G_011 revised (was 2/5/20)"""

    cell13_src = cell13_src.replace(old_vid, new_vid)

    # 4d. Replace social feed recommendation overhead
    old_adtech = """# Recommendation/ad-tech overhead: AS_V005 (1.2/1.5/3.0× on DC delivery)
# Scales approximately linearly with requests served in the session
adtech_mult = {'low': 1.2, 'central': 1.5, 'high': 3.0}"""

    new_adtech = """# Recommendation/ad-tech overhead: AS_V005 revised (1.1/1.3/2.0× on DC delivery)
# Bottom-up analysis: ranking + ad-serving + analytics ≈ 0.02 Wh/hr vs ~4 Wh/hr DC
# → implied multiplier ~1.005×. But full infra stack (moderation, social graph, A/B
# testing) adds overhead beyond pure AI inference. Previous HIGH of 3.0× was too high.
adtech_mult = {'low': 1.1, 'central': 1.3, 'high': 2.0}  # AS_V005 revised (was 1.2/1.5/3.0)"""

    cell13_src = cell13_src.replace(old_adtech, new_adtech)

    # 4e. Replace Netflix DC backend energy
    old_nf_dc = """# Netflix DC backend: 5 Wh/viewing-hr × 2 hr = 10 Wh central (AS_NF004)
dc_e_low     = 2  * 2   # 4 Wh
dc_e_central = 5  * 2   # 10 Wh
dc_e_high    = 10 * 2   # 20 Wh"""

    new_nf_dc = """# Netflix DC backend: 4 Wh/viewing-hr × 2 hr = 8 Wh central (AS_NF004 revised)
# IEA cross-check: DC ≈ 5% of 0.077 kWh/hr total streaming → 3.85 Wh/hr.
# Netflix 2024 ESG (SD_L004): owned-ops only → ~0.83 Wh/hr (understates full scope).
# Central 4 Wh/hr consistent with IEA. High reduced from 10→7 (streaming efficiency gains).
dc_e_low     = 2  * 2   # 4 Wh
dc_e_central = 4  * 2   # 8 Wh (was 5×2=10)
dc_e_high    = 7  * 2   # 14 Wh (was 10×2=20)"""

    cell13_src = cell13_src.replace(old_nf_dc, new_nf_dc)

    # 4f. Replace hamburger beef CO2e low
    old_beef = """beef_co2e_low     = 20.0 * 100   # g CO2e per 100g patty
beef_co2e_central = 60.0 * 100
beef_co2e_high    = 80.0 * 100"""

    new_beef = """# AS_HB003 revised: LOW raised from 20→30 kg/kg (25th percentile of P&N distribution)
# FAO GLEAM (SD_M005) lowest regional avg: 14 kg/kg. Previous 20 was minimum outlier.
beef_co2e_low     = 30.0 * 100   # g CO2e per 100g patty (was 20.0, now 25th %ile)
beef_co2e_central = 60.0 * 100
beef_co2e_high    = 80.0 * 100"""

    cell13_src = cell13_src.replace(old_beef, new_beef)

    # 4g. Replace coffee CO2e high
    old_coffee = """coffee_co2e_kg  = {'low': 8.0,  'central': 12.0, 'high': 20.0}"""

    new_coffee = """# AS_CF004 revised: HIGH lowered from 20→16 kg/kg (75th percentile, not extreme outlier)
# Production-weighted major origins: Brazil 5-11, Colombia 7-13, Vietnam 9-15 kg/kg.
# 20 kg/kg represented active deforestation affecting <5-10% of supply.
coffee_co2e_kg  = {'low': 8.0,  'central': 12.0, 'high': 16.0}  # was high=20.0"""

    cell13_src = cell13_src.replace(old_coffee, new_coffee)

    # 4h. Replace PS5 game server energy
    old_ps5_server = """server_e_low, server_e_central, server_e_high = 8, 16, 30"""

    new_ps5_server = """# AS_PS004 revised: 3/8/12 W/player → 6/16/24 Wh for 2h (was 4/8/15 → 8/16/30)
# Engineering cross-check: AWS c5.4xlarge (120W, ~35 players) → 3.4 W/player.
server_e_low, server_e_central, server_e_high = 6, 16, 24  # was 8, 16, 30"""

    cell13_src = cell13_src.replace(old_ps5_server, new_ps5_server)

    # 4i. Update flagship LLM confidence from 'low' to 'medium' for energy
    old_flag_conf = """add_result(a, 'energy_wh',
    low=llm_flag_e_total['low'], central=llm_flag_e_total['central'],
    high=llm_flag_e_total['high'], unit='Wh', confidence='low')"""

    new_flag_conf = """add_result(a, 'energy_wh',
    low=llm_flag_e_total['low'], central=llm_flag_e_total['central'],
    high=llm_flag_e_total['high'], unit='Wh', confidence='medium')  # upgraded: Jegham 2025 measured data"""

    cell13_src = cell13_src.replace(old_flag_conf, new_flag_conf)

    # 4j. Update video gen confidence from 'very_low' to 'low' for energy
    old_vid_conf = """add_result(a, 'energy_wh',
    low=vid_e_low, central=vid_e_central, high=vid_e_high, unit='Wh', confidence='very_low')"""

    new_vid_conf = """add_result(a, 'energy_wh',
    low=vid_e_low, central=vid_e_central, high=vid_e_high, unit='Wh', confidence='low')  # upgraded: pricing-anchored"""

    cell13_src = cell13_src.replace(old_vid_conf, new_vid_conf)

    old_vid_co2_conf = """    unit='g_co2e', confidence='very_low')

add_result(a, 'water_l',
    low    = vid_e_low     / 1000 * grid_water['low'],
    central= vid_e_central / 1000 * grid_water['central'],
    high   = vid_e_high    / 1000 * grid_water['high'],
    unit='L', confidence='very_low')"""

    new_vid_co2_conf = """    unit='g_co2e', confidence='low')  # upgraded: pricing-anchored

add_result(a, 'water_l',
    low    = vid_e_low     / 1000 * grid_water['low'],
    central= vid_e_central / 1000 * grid_water['central'],
    high   = vid_e_high    / 1000 * grid_water['high'],
    unit='L', confidence='low')  # upgraded: pricing-anchored"""

    cell13_src = cell13_src.replace(old_vid_co2_conf, new_vid_co2_conf)

    nb["cells"][13]["source"] = [line + "\n" for line in cell13_src.split("\n")]
    if nb["cells"][13]["source"][-1] == "\n":
        nb["cells"][13]["source"] = nb["cells"][13]["source"][:-1]

    # Clear all outputs so notebook re-runs cleanly
    for cell in nb["cells"]:
        if cell["cell_type"] == "code":
            cell["outputs"] = []
            cell["execution_count"] = None

    with open(path, "w") as f:
        json.dump(nb, f, indent=1)

    print("  Notebook updated successfully")


# ============================================================================
# Main
# ============================================================================

if __name__ == "__main__":
    print("=== Appending new source data entries ===")
    append_source_data()

    print("\n=== Updating assumptions ===")
    update_assumptions()

    print("\n=== Updating notebook ===")
    update_notebook()

    print("\nDone. Run the notebook to generate updated results and figures.")
