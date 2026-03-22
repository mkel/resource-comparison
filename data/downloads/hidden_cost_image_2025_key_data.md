# "Hidden Cost of an Image" 2025 — Key Data Extracted
Source: https://arxiv.org/html/2506.17016v1
Accessed: 2026-03-22 (via WebFetch)
Full title: "The Hidden Cost of an Image: Quantifying the Energy Consumption of AI Image Generation"

## Hardware used
AMD Ryzen 9 7950X, 128 GB RAM, NVIDIA RTX 4090.
Energy measured via CodeCarbon (CPU + GPU + RAM).

## Resolution range tested
512×512, 768×1024, 1024×1024. NO 1536px or 2048px tested.

## Resolution scaling factors (measured)
- SDXL (no quantization): 2.88× energy increase from 512×512 → 1024×1024
- SDXL (int8 quantization): 2.14× increase from 512×512 → 1024×1024
- FLUX.1 schnell (no quantization): 1.50× increase from 512×512 → 1024×1024
- FLUX.1 schnell (int8 quantization): 1.63× increase from 512×512 → 1024×1024
- Full model range: 1.3× to 4.7× energy increase per resolution doubling

## Absolute energy values
- Overall range across all models: 0.086 mWh/image (LCM_SSD_1B) to 4.08 mWh/image (Lumina)
- SDXL and FLUX.1 specific per-resolution absolute values are in bar charts (not machine-readable text)
- kWh/1000 images not tabulated in text; requires figure reading

## Key implication for AS_F001 (2K resolution scaling, 1024→2048px)
Current assumption: 2.5× central (range 2–4×) for going from 1024px → 2048px

From this paper, the 512→1024px scaling is:
- SDXL: 2.88× (no quant), 2.14× (int8)
- FLUX.1: 1.50× (both conditions)

For 1024→2048px extrapolation, the same per-doubling factors likely apply:
- SDXL 1024→2048: ~2.88× (SDXL is quadratic in latent space)
- FLUX.1 1024→2048: ~1.50× (more efficient architecture)

Revised AS_F001 range:
- Low: 1.5× (FLUX.1-style efficient architecture, analogous to commercial Imagen 3 / efficient deployment)
- Central: 2.0× (geometric mean of SDXL and FLUX.1 = sqrt(2.88 × 1.50) = 2.08×)
- High: 3.0× (SDXL no-quantization, worse-case diffusion)

This narrows the HIGH end from 4× to 3× and changes the central from 2.5× to 2.0×.
