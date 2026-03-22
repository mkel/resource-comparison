# SCARIF 2024 — Key Data Extracted
Source: https://arxiv.org/html/2401.06270
Accessed: 2026-03-22 (via WebFetch)

## Server embodied carbon estimates (system-level, manufacturing phase)
- Dell R740 + 1× V100 GPU: 2,159 kg CO2e total
- Dell R750 + 1× A100 GPU: 2,542 kg CO2e total
- CPU-only server (Dell R740 baseline): ~1,994 kg CO2e

## GPU component contribution
- Adding 1× V100 to Dell R740 adds ~165 kg CO2e above CPU server (~8% of total)
- Adding 1× A100 to Dell R750 adds ~549 kg CO2e above CPU-only baseline
- IC (integrated circuit) components dominate: 84–99.5% of embodied carbon

## What SCARIF does NOT contain
- H100-specific data: not present
- The "3.4× GPU-vs-CPU multiplier" cited as SD_J001 does NOT appear in this paper
  - Possible sources: check original SCARIF extended version or other papers
- No confidence intervals — point estimates only

## Derived implications for AS_G010
Current assumption: 1,800 kg CO2e, range 1,000–3,000 kg (for a GPU inference server)
SCARIF data suggests:
- A server with 1 A100: ~2,542 kg CO2e (already above current central)
- A server with 4× A100/H100: ~1,994 + 4×549 = ~4,190 kg CO2e (above current high)
- A server with 8× A100/H100: ~1,994 + 8×600 = ~6,794 kg CO2e

Conclusion: Current assumption UNDERSTATES embodied carbon for multi-GPU inference servers.
For a "typical" AI inference server with 4× GPU: central should be ~3,000–4,500 kg, not 1,800 kg.
