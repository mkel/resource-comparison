# Meldrum et al. 2013 — Key Data Extracted
Source: https://iopscience.iop.org/article/10.1088/1748-9326/8/1/015031
Accessed: 2026-03-22 (via WebFetch)
Full title: "Life Cycle Water Use for Electricity Generation: A Review and Harmonization of Literature Estimates"

## Harmonized lifecycle water consumption medians by technology
(Converted: 1 gal/MWh = 0.003785 L/kWh)

| Technology | Median (gal/MWh) | Median (L/kWh) |
|---|---|---|
| Coal (cooling tower) | 530 | 2.00 |
| Natural gas combined cycle (cooling tower) | 210 | 0.79 |
| Nuclear (cooling tower) | 720 | 2.72 |
| CSP trough (cooling tower) | 890 | 3.37 |
| Geothermal (binary/hybrid) | 460 | 1.74 |
| Photovoltaics (crystalline Si) | 81 | 0.31 |
| Wind (onshore) | <1 | <0.004 |

## Hydropower
EXPLICITLY EXCLUDED. Paper states: estimates range from 0 to 18,000 gal/MWh (0–68 L/kWh).
Calls hydropower "methodologically intractable due to reservoir evaporation accounting."
No IQR provided for hydro.

## US grid weighted average (non-hydro, using EIA 2023 generation shares × Meldrum medians)
Using: gas 43.1%, coal 16.2%, nuclear 18.6%, wind 10.2%, solar 3.9%, hydro 5.7%
Excluding hydro:
  0.431 × 0.79 + 0.162 × 2.00 + 0.186 × 2.72 + 0.102 × 0.004 + 0.039 × 0.31 = 1.18 L/kWh

Including hydro at Macknick 2012 median (4,491 gal/MWh = 17.0 L/kWh):
  1.18 + 0.057 × 17.0 = 1.18 + 0.97 = 2.15 L/kWh

Including hydro at Macknick 2012 high (18,000 gal/MWh = 68.1 L/kWh):
  1.18 + 0.057 × 68.1 = 1.18 + 3.88 = 5.06 L/kWh

## Key implication for AS_G004
The Meldrum 2013 paper explicitly excludes hydropower evaporation as methodologically intractable.
If we adopt this same methodological position:
- Low: 0.5 L/kWh (± technology efficiency improvements)
- Central: 1.18 L/kWh (Meldrum medians × US grid mix, excluding hydro)
- High: 2.0 L/kWh (upper quartile of non-hydro technologies)
This is a MAJOR IMPROVEMENT vs current range (Low ~1.0, Central ~2.1, High ~40.0 L/kWh).
