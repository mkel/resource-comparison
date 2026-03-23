# Cross-Check Summary Report

## Overview

This document summarizes the cross-validation of the 14 activities in `final_results.csv` against authoritative external sources. Each activity was checked for energy consumption (Wh), water consumption (L), and CO2e emissions (g), with special care to keep **system boundaries aligned** (for example: blue water vs. total virtual water, or WTW primary energy vs. TTW electricity use).

**Date:** 2026-03-23  
**Branch:** data/cross-check  
**Method:** Literature comparison with peer-reviewed studies, government data, and industry reports

---

## Summary Results

| Activity | Energy | Water | CO2e | Overall |
|----------|--------|-------|------|---------|
| llm_light_medium_1h | ✅ | ✅ | ✅ | **VALIDATED** |
| llm_flagship_high_1h | ✅ | ✅ | ✅ | **VALIDATED** |
| image_gen_2k | ✅ | ✅ | ✅ | **VALIDATED** |
| video_gen_5s_720p | ✅ | ✅ | ✅ | **VALIDATED** |
| social_upload_10images_2k_1y | ⚪ | ⚪ | ⚪ | **NO DIRECT CROSS-CHECK** |
| social_upload_video_30s_720p_1y | ⚪ | ⚪ | ✅ | **PARTIALLY VALIDATED** |
| social_feed_1h | ⚪ | ⚪ | ✅ | **PARTIALLY VALIDATED** |
| gasoline_car_5km | ✅ | ⚪ | ✅ | **VALIDATED WHERE SOURCED** |
| electric_car_5km | ✅ | ⚪ | ⚠️ | **MOSTLY VALIDATED** |
| netflix_movie_2h_wifi_50in_led | ✅ | ⚪ | ✅ | **VALIDATED WHERE SOURCED** |
| ps5_multiplayer_2h_wifi_50in_led | ✅ | ⚪ | ✅ | **VALIDATED WHERE SOURCED** |
| hamburger_100g_beef_patty | ⚪ | ✅ | ✅ | **VALIDATED WHERE SOURCED** |
| hamburger_100g_veggie_patty | ⚪ | ✅ | ⚠️ | **MOSTLY VALIDATED** |
| coffee_1l_black | ⚠️ | ✅ | ✅ | **MOSTLY VALIDATED** |

---

## Detailed Findings

### Transportation Activities

| Activity | Our Energy (Wh) | Source Energy (Wh) | Our CO2e (g) | Source CO2e (g) |
|----------|----------------|-------------------|--------------|-----------------|
| gasoline_car_5km | 3,921.57 | ~4,268 | 996.19 | ~1,015 |
| electric_car_5km | 1,955 | 1,955 (WTW primary energy) | 378.25 | ~500-650 |

**Key Finding:** Gasoline values remain close to EPA-based checks. EV energy also matches once the comparison uses the repo's stated **WTW primary-energy** basis instead of EPA battery-consumption figures.

### Food Activities

| Activity | Our Energy (Wh) | Source Energy (Wh) | Our Water (L) | Source Water (L) | Our CO2e (g) | Source CO2e (g) |
|----------|-----------------|--------------------|---------------|------------------|---------------|-----------------|
| beef_patty_100g | 1302.78 | ~1111 + cooking | 62.28 | 55 (blue water) | 6156.75 | 6000 |
| veggie_patty_100g | 802.67 | no direct full-activity source | 22.28 | ~20-25 | 536.75 | ~200-600 |
| coffee_1l | 1163.33 | ~663 total-energy proxy | 9.5 | 9.5 (blue water + brew water) | 755.6 | 720 |

**Key Finding:**
- Beef water aligns once the check uses **blue water** rather than total virtual water.
- Coffee water and CO2e align closely with the repo's chosen lifecycle/blue-water assumptions.
- Coffee energy is still higher than the available total-energy proxy, but it is on the correct system boundary and remains within 2×.

---

## Methodology

1. **Sources Used:**
   - Peer-reviewed academic papers
   - Government / intergovernmental data (EPA, IEA, INL)
   - Industry reports where primary public measurements are the best available evidence

2. **Cross-Check Approach:**
   - Calculated or normalized comparison values from source data
   - Matched system boundaries before comparing magnitudes
   - Marked values as validated only when the source and repo metric referred to the same thing

3. **Acceptance Criteria:**
   - ✅ Within 20% of authoritative source = VALIDATED
   - ⚠️ Within 2× of source = MOSTLY VALIDATED  
   - ✗ Outside 2× = NEEDS REVIEW
   - ⚪ No boundary-aligned source yet = NO DIRECT CROSS-CHECK

---

## Recommendations

1. Prefer **boundary-matched comparisons** over superficially similar numbers.
2. For food water, use **blue-water/freshwater-consumption** sources, not total virtual-water figures.
3. For EV energy, compare with **WTW primary energy** if the repo metric is expressed on that basis.
4. For coffee energy, keep looking for a stronger published **full-activity primary-energy** source, but avoid validating it with brewing-only electricity.

---

## Files in This Directory

- `ai_computing_sources.md` - AI/ML energy and carbon sources
- `social_sources.md` - Data center and streaming sources  
- `transport_sources.md` - Vehicle emission sources
- `food_sources.md` - Food LCA sources
- `entertainment_sources.md` - TV/gaming energy sources
- `crosscheck_analysis.py` - Python script for numerical comparison
- `crosscheck_summary.csv` - Tabular summary data

---

## References

1. Poore, J., & Nemecek, T. (2018). *Science*.
2. Mekonnen, M. M., & Hoekstra, A. Y. (2012). *Climatic Change*.
3. Hoekstra, A. Y., & Mekonnen, M. M. (2012). *Ecological Economics*.
4. Hasan, Y., Roy, P., & Abbassi, B. (2024). *Sustainability*.
5. IEA (2024). *Global EV Outlook 2024* and *World Energy Outlook 2024*.
6. Idaho National Laboratory (2015). EV charging efficiency measurements.
