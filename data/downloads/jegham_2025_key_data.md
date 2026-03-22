# Jegham 2025 — Key Data Extracted
Source: https://arxiv.org/html/2505.09598v1
Accessed: 2026-03-22 (via WebFetch)

## Prompt size definitions
- Short: 100 input + 300 output tokens
- Medium: 1,000 input + 1,000 output tokens
- Long: 10,000 input + 1,500 output tokens

## Energy per prompt (Wh) — full table

| Model | Short (Wh) | Medium (Wh) | Long (Wh) |
|---|---|---|---|
| GPT-4o (Mar '25) | 0.421 ± 0.127 | 1.214 ± 0.391 | 1.788 ± 0.363 |
| GPT-4o mini | 0.421 ± 0.082 | 1.418 ± 0.332 | 2.106 ± 0.477 |
| GPT-4.1 | 0.918 ± 0.498 | 2.513 ± 1.286 | 4.233 ± 1.968 |
| GPT-4.1 mini | 0.421 ± 0.197 | 0.847 ± 0.379 | 1.590 ± 0.801 |
| GPT-4.1 nano | 0.103 ± 0.037 | 0.271 ± 0.087 | 0.454 ± 0.208 |
| GPT-4.5 | 6.723 ± 1.207 | 20.500 ± 3.821 | 30.495 ± 5.424 |
| GPT-4 Turbo | 1.656 ± 0.389 | 6.758 ± 2.928 | 9.726 ± 2.686 |
| GPT-4 | 1.978 ± 0.419 | 6.512 ± 1.501 | — |
| o1 | 4.446 ± 1.779 | 12.100 ± 3.922 | 17.486 ± 7.701 |
| o1-mini | 0.631 ± 0.205 | 1.598 ± 0.528 | 3.605 ± 0.904 |
| o3 | 7.026 ± 3.663 | 21.414 ± 14.273 | 39.223 ± 20.317 |
| o3-mini | 0.850 ± 0.336 | 2.447 ± 0.943 | 2.920 ± 0.684 |
| o3-mini (high) | 2.319 ± 0.670 | 5.128 ± 1.599 | 4.596 ± 1.453 |
| o4-mini (high) | 2.916 ± 1.605 | 5.039 ± 2.764 | 5.666 ± 2.118 |
| Claude-3.7 Sonnet | 0.836 ± 0.102 | 2.781 ± 0.277 | 5.518 ± 0.751 |
| Claude-3.7 Sonnet (extended thinking) | 3.490 ± 0.304 | 5.683 ± 0.508 | 17.045 ± 4.400 |
| DeepSeek-R1 | 23.815 ± 2.160 | 29.000 ± 3.069 | 33.634 ± 3.798 |
| DeepSeek-V3 | 3.514 ± 0.482 | 9.129 ± 1.294 | 13.838 ± 1.797 |
| LLaMA-3.1-8B | 0.103 ± 0.016 | 0.329 ± 0.051 | 0.603 ± 0.094 |
| LLaMA-3.1-70B | 1.101 ± 0.132 | 3.558 ± 0.423 | 11.628 ± 1.385 |
| LLaMA-3.1-405B | 1.991 ± 0.315 | 6.911 ± 0.769 | 20.757 ± 1.796 |
| LLaMA-3.2 1B | 0.070 ± 0.011 | 0.218 ± 0.035 | 0.342 ± 0.056 |
| LLaMA-3.2 3B | 0.115 ± 0.019 | 0.377 ± 0.066 | 0.573 ± 0.098 |
| LLaMA-3.2-vision 11B | 0.071 ± 0.011 | 0.214 ± 0.033 | 0.938 ± 0.163 |
| LLaMA-3.2-vision 90B | 1.077 ± 0.096 | 3.447 ± 0.302 | 5.470 ± 0.493 |
| LLaMA-3.3 70B | 0.247 ± 0.032 | 0.857 ± 0.113 | 1.646 ± 0.220 |

Note: Gemini models not included in this study.

## Environmental multipliers used (Table 1)
- OpenAI (Azure): PUE 1.12, WUE on-site 0.30 L/kWh, WUE off-site 3.142 L/kWh, CIF 0.3528 kgCO2e/kWh
- Anthropic (AWS): PUE 1.14, WUE on-site 0.18 L/kWh, WUE off-site 3.142 L/kWh, CIF 0.385 kgCO2e/kWh

## Water per prompt (derived in paper)
- GPT-4o short: ~0.36 mL; medium: ~1.04 mL; long: ~1.53 mL
- Claude-3.7 Sonnet short: ~0.59 mL; medium: ~1.95 mL; long: ~3.88 mL
- DeepSeek-R1: >150 mL (much higher due to Chinese grid + high energy)
- GPT-4.1 nano: <2 mL all sizes

## Key implication for AS_E011 (flagship energy per turn)
- Non-reasoning flagship (GPT-4o, GPT-4.1, Claude-3.7): short 0.4–0.9 Wh, medium 1.2–2.8 Wh, long 1.8–5.5 Wh
- Reasoning flagship (o1): short 4.4 Wh, medium 12.1 Wh, long 17.5 Wh
- Heavy reasoning (o3): short 7.0 Wh, medium 21.4 Wh, long 39.2 Wh
- Extended thinking (Claude-3.7): short 3.5 Wh, medium 5.7 Wh, long 17.0 Wh
