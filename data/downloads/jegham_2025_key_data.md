# Jegham 2025 — Key Data Extracted

Source: https://arxiv.org/abs/2505.09598
Version: v6 (November 24, 2025) — updated from v1; values significantly revised
Accessed: 2026-03-23 (via WebFetch)

## Prompt size definitions
- Short: 100 input + 300 output tokens
- Medium: 1,000 input + 1,000 output tokens
- Long: 10,000 input + 1,500 output tokens

## Energy per prompt (Wh) — Table 4, v6

| Model | Short (Wh) | Medium (Wh) | Long (Wh) |
|---|---|---|---|
| GPT-4.1 | 0.871 ± 0.302 | 3.161 ± 0.515 | 4.833 ± 0.650 |
| GPT-4.1 mini | 0.450 ± 0.081 | 1.545 ± 0.211 | 2.122 ± 0.348 |
| GPT-4.1 nano | 0.207 ± 0.047 | 0.575 ± 0.108 | 0.827 ± 0.094 |
| o4-mini (high) | 3.649 ± 1.468 | 7.380 ± 2.177 | 7.237 ± 1.674 |
| o3 | 1.177 ± 0.224 | 5.153 ± 2.107 | 12.222 ± 1.082 |
| o3-mini (high) | 3.012 ± 0.991 | 6.865 ± 1.330 | 5.389 ± 1.183 |
| o3-mini | 0.674 ± 0.015 | 2.423 ± 0.237 | 3.525 ± 0.168 |
| o1 | 2.268 ± 0.654 | 4.047 ± 0.497 | 6.181 ± 0.877 |
| o1-mini | 0.535 ± 0.182 | 1.547 ± 0.405 | 2.317 ± 0.530 |
| GPT-4o (Mar '25) | 0.423 ± 0.085 | 1.215 ± 0.241 | 2.875 ± 0.421 |
| GPT-4o mini | 0.577 ± 0.139 | 1.897 ± 0.570 | 3.098 ± 0.639 |
| GPT-4 Turbo | 1.699 ± 0.355 | 5.940 ± 1.441 | 9.877 ± 1.304 |
| GPT-4 | 1.797 ± 0.259 | 6.925 ± 1.553 | — |
| DeepSeek-R1 (DeepSeek host) | 19.251 ± 9.449 | 24.596 ± 9.400 | 29.078 ± 9.725 |
| DeepSeek-V3 (DeepSeek host) | 2.777 ± 0.223 | 8.864 ± 0.724 | 13.162 ± 1.126 |
| DeepSeek-R1 (Azure) | 2.353 ± 1.129 | 4.331 ± 1.695 | 7.410 ± 2.159 |
| DeepSeek-V3 (Azure) | 0.742 ± 0.125 | 2.165 ± 0.578 | 3.696 ± 0.221 |
| Claude-3.7 Sonnet | 0.950 ± 0.040 | 2.989 ± 0.201 | 5.671 ± 0.302 |
| Claude-3.5 Sonnet | 0.973 ± 0.066 | 3.638 ± 0.256 | 7.772 ± 0.345 |
| Claude-3.5 Haiku | 0.975 ± 0.063 | 4.464 ± 0.283 | 8.010 ± 0.338 |
| LLaMA-3-8B | 0.108 ± 0.002 | 0.370 ± 0.005 | — |
| LLaMA-3-70B | 0.861 ± 0.022 | 2.871 ± 0.094 | — |
| LLaMA-3.1-8B | 0.052 ± 0.008 | 0.172 ± 0.015 | 0.443 ± 0.028 |
| LLaMA-3.1-70B | 1.271 ± 0.020 | 4.525 ± 0.053 | 19.183 ± 0.560 |
| LLaMA-3.1-405B | 2.226 ± 0.142 | 9.042 ± 0.385 | 25.202 ± 0.526 |
| LLaMA-3.2 1B | 0.109 ± 0.013 | 0.342 ± 0.025 | 0.552 ± 0.059 |
| LLaMA-3.2 3B | 0.143 ± 0.006 | 0.479 ± 0.017 | 0.707 ± 0.020 |
| LLaMA-3.2-vision 11B | 0.078 ± 0.021 | 0.242 ± 0.071 | 1.087 ± 0.060 |
| LLaMA-3.2-vision 90B | 1.235 ± 0.054 | 4.534 ± 0.448 | 6.852 ± 0.780 |
| LLaMA-3.3 70B | 0.237 ± 0.023 | 0.760 ± 0.079 | 1.447 ± 0.188 |

Note: Gemini models not included in this study.
Note: GPT-4.5 and Claude-3.7 Sonnet (extended thinking) were present in v1 but REMOVED in v6.

### v1-only data (removed in v6, kept for reference)

| Model | Short (Wh) | Medium (Wh) | Long (Wh) |
|---|---|---|---|
| GPT-4.5 | 6.723 ± 1.207 | 20.500 ± 3.821 | 30.495 ± 5.424 |
| Claude-3.7 Sonnet (extended thinking) | 3.490 ± 0.304 | 5.683 ± 0.508 | 17.045 ± 4.400 |

### Major v1→v6 changes for reasoning models

| Model | Metric | v1 | v6 | Change |
|---|---|---|---|---|
| o3 | short | 7.026 | 1.177 | -83% |
| o3 | medium | 21.414 | 5.153 | -76% |
| o3 | long | 39.223 | 12.222 | -69% |
| o1 | short | 4.446 | 2.268 | -49% |
| o1 | medium | 12.100 | 4.047 | -67% |
| o1 | long | 17.486 | 6.181 | -65% |

These large revisions likely reflect methodology improvements in the paper's subsequent versions.

## Environmental multipliers used (Table 1)
- OpenAI (Azure): PUE 1.12, WUE on-site 0.30 L/kWh, WUE off-site 3.142 L/kWh, CIF 0.3528 kgCO2e/kWh
- Anthropic (AWS): PUE 1.14, WUE on-site 0.18 L/kWh, WUE off-site 3.142 L/kWh, CIF 0.385 kgCO2e/kWh
- DeepSeek: PUE 1.30 (est.), WUE on-site 1.20 L/kWh, CIF 0.5810 kgCO2e/kWh

## GPT-5 external estimates (not from Jegham)
- Source: University of Rhode Island AI Lab, August 2025 (press reports, no published paper)
- GPT-5 average medium query: ~18.35 Wh (range 2–40 Wh)
- Methodology: response time × hardware power draw (estimated, not measured)
- ~8.6× GPT-4 energy per query
- Quality: secondary_commentary — rough estimate with acknowledged assumptions

## Key implications for activity models

### Flagship high-effort session (v6 data)
Reasoning models measured in v6:
- o3: 1.177 / 5.153 / 12.222 (short/med/long) — 2025 flagship reasoning
- o4-mini (high): 3.649 / 7.380 / 7.237 — 2025 reasoning, flatter scaling
- o1: 2.268 / 4.047 / 6.181 — 2024 reasoning model
- DeepSeek-R1 (Azure): 2.353 / 4.331 / 7.410 — open-source reasoning on Western infra

30-turn session totals (10 short + 10 medium + 10 long, server only):
- o3: 185.5 Wh
- o4-mini (high): 182.7 Wh
- o1: 125.0 Wh
- DeepSeek-R1 (Azure): 140.9 Wh
- GPT-4.5 (v1): 577.2 Wh (if v1 data trusted)

### Light/medium session (v6 data)
- GPT-4.1 nano: 0.207 / 0.575 / 0.827
- GPT-4o mini: 0.577 / 1.897 / 3.098
