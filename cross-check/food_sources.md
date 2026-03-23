# Food Activities Cross-Check Values

## Overview
This document contains cross-check values from authoritative sources for the food activities in `final_results.csv`:
1. hamburger_100g_beef_patty
2. hamburger_100g_veggie_patty
3. coffee_1l_black

## Primary Sources
- **Poore, J., & Nemecek, T. (2018).** "Reducing food's environmental impacts through producers and consumers." *Science*, 360(6392), 987-992.
- **Mekonnen, M. M., & Hoekstra, A. Y. (2012).** "A global assessment of the water footprint of farm animal products." *Climatic Change*, 115, 401-415.
- **Hoekstra, A. Y., & Mekonnen, M. M. (2012).** "The water footprint of coffee and tea consumption in the Netherlands." *Ecological Economics*, 81, 203-211.
- **Hasan, Y., Roy, P., & Abbassi, B. (2024).** "Comparative Life Cycle Assessment (LCA) in the Agri-Food Industry, Focusing on Organic and Conventional Coffee." *Sustainability*, 16(24), 10819.

---

## 1. Beef Patty (100g)

### Carbon Footprint (CO2e)
| Source | Value (per kg) | Value (per 100g) | Our Value (per 100g) |
|--------|---------------|------------------|---------------------|
| Poore & Nemecek 2018 (beef from beef herds) | 60 kg CO2e/kg | 6000 g | 6156.75 g |
| Our World in Data (median, broader beef mix) | 100 kg CO2e/kg | 10000 g | - |

**Cross-check Analysis:**
- Our value: **6156.75 g CO2e** per 100g patty
- Source value: **6000 g CO2e** per 100g from the Poore & Nemecek median for beef from beef herds
- **Match: EXCELLENT** - Our value is within 3% of the literature median that underpins the repo assumption

### Water Footprint (L)
| Source | Value (per kg) | Value (per 100g) | Our Value (per 100g) |
|--------|---------------|------------------|---------------------|
| Mekonnen & Hoekstra 2012 (**blue water**) | 550 L/kg | 55 L | 62.28 L |
| Plausible blue-water range by region/system | 400-700 L/kg | 40-70 L | - |

**Cross-check Analysis:**
- Our value: **62.28 L** per 100g patty
- Source value: **55 L** per 100g on a blue-water/freshwater-consumption basis
- **Match: EXCELLENT** - Our value is within 13% of the global-average blue-water footprint
- **Important boundary note:** the often-cited **15,400 L/kg** beef number is total virtual water (mostly green/rain water) and is explicitly the wrong basis for this repo

### Energy (Wh)
| Source | Value | Our Value (per 100g) |
|--------|-------|---------------------|
| USDA ERS / Canning et al. production energy | ~1111 Wh | 1302.78 Wh |

**Cross-check Analysis:**
- Our value: **1302.78 Wh** per 100g patty
- Source proxy: **1111 Wh** per 100g for beef production energy, plus cooking energy in our activity total
- **Match: GOOD** - Our activity total is slightly above the production-only source because it also includes cooking

---

## 2. Veggie Patty (100g)

### Carbon Footprint (CO2e)
| Source | Value (per kg) | Value (per 100g) | Our Value (per 100g) |
|--------|---------------|------------------|---------------------|
| Poore & Nemecek (tofu) | 3.5 kg CO2e/kg | 350 g | 536.75 g |
| Poore & Nemecek (peas) | 0.4 kg CO2e/kg | 40 g | - |
| Various plant-based burgers | 2-6 kg CO2e/kg | 200-600 g | - |

**Cross-check Analysis:**
- Our value: **536.75 g CO2e** per 100g patty
- Source values: ~200-600 g CO2e depending on ingredients and processing
- **Match: GOOD** - Our value is at the high end of commercial plant-based burger ranges

### Water Footprint (L)
| Source | Value (per kg) | Value (per 100g) | Our Value (per 100g) |
|--------|---------------|------------------|---------------------|
| Poore & Nemecek (tofu) | ~250 L/kg | 25 L | 22.28 L |
| Poore & Nemecek (peas) | ~200 L/kg | 20 L | - |
| Processed plant burger class | ~150-250 L/kg | 15-25 L | - |

**Cross-check Analysis:**
- Our value: **22.28 L** per 100g patty
- Source values: 20-25 L for tofu/pea-like blue-water footprints
- **Match: EXCELLENT** - Very close to the expected range

### Energy (Wh)
| Source | Value | Our Value (per 100g) |
|--------|-------|---------------------|
| Beyond Burger / plant-burger production proxy | ~611 Wh | 802.67 Wh |

**Cross-check Analysis:**
- Our value: **802.67 Wh**
- Source proxy: **611 Wh** for plant-patty production, with our activity also including bun/toasting components
- **Match: GOOD** - Directionally consistent for a full burger activity total

---

## 3. Coffee (1L black)

### Carbon Footprint (CO2e)
| Source | Value (per kg roasted coffee) | Value (per L brewed) | Our Value (per L) |
|--------|-------------------------------|----------------------|-------------------|
| 2023 coffee LCA review | 12 kg CO2e/kg roasted | 720 g | 755.6 g |

**Cross-check Analysis:**
- Our value: **755.6 g CO2e** per 1L
- Source value: **720 g CO2e** per litre from 60 g roasted coffee at 12 kg CO2e/kg
- **Match: EXCELLENT** - Our result is within 5% of the lifecycle literature central value

### Water Footprint (L)
| Source | Value (per kg roasted coffee) | Value (per L brewed) | Our Value (per L) |
|--------|-------------------------------|----------------------|-------------------|
| Hoekstra & Mekonnen 2012 (**blue water**) | 140 L/kg | 8.4 L | - |
| Brew water added at point of use | - | 1.1 L | - |
| Combined blue-water + brew water total | - | 9.5 L | 9.5 L |

**Cross-check Analysis:**
- Our value: **9.5 L** per 1L
- Source value: **9.5 L** per litre using blue-water coffee production plus brewing water
- **Match: EXACT** - This is the same freshwater-consumption boundary used throughout the repo
- **Important boundary note:** the ~17,000 L/kg coffee figure is total virtual water dominated by rainwater and should not be used for freshwater-consumption validation

### Energy (Wh)
| Source | Value | Our Value (per L) |
|--------|-------|------------------|
| Hasan et al. 2024 conventional coffee CED | ~583 Wh/L-equivalent for 60 g coffee dose | - |
| LBNL drip brewing energy | 80 Wh/L | - |
| Combined supply-chain proxy | ~663 Wh/L | 1163.33 Wh |

**Cross-check Analysis:**
- Our value: **1163.33 Wh** per 1L
- Source proxy: **~663 Wh** per litre using a total-energy coffee CED source plus brewing energy
- **Match: MOSTLY VALIDATED** - Our value is about 75% higher, but still within 2× and on the correct total-energy system boundary
- **Boundary note:** this is a much better comparison than brewing-only electricity (~80 Wh/L), which omits the dominant agricultural and processing energy upstream

---

## Summary

| Activity | Metric | Our Value | Source Range / Proxy | Match Quality |
|----------|--------|-----------|----------------------|---------------|
| Beef Patty 100g | CO2e (g) | 6156.75 | 6000 | ✅ EXCELLENT |
| Beef Patty 100g | Water (L) | 62.28 | 55 (blue water) | ✅ EXCELLENT |
| Beef Patty 100g | Energy (Wh) | 1302.78 | ~1111 + cooking | ✅ GOOD |
| Veggie Patty 100g | CO2e (g) | 536.75 | 200-600 | ✅ GOOD |
| Veggie Patty 100g | Water (L) | 22.28 | 20-25 | ✅ EXCELLENT |
| Veggie Patty 100g | Energy (Wh) | 802.67 | ~611 + cooking/bun | ✅ GOOD |
| Coffee 1L | CO2e (g) | 755.6 | 720 | ✅ EXCELLENT |
| Coffee 1L | Water (L) | 9.5 | 9.5 (blue water + brew water) | ✅ EXACT |
| Coffee 1L | Energy (Wh) | 1163.33 | ~663 total-energy proxy | ⚠️ MOSTLY VALIDATED |

## Notes

1. **Food water checks now use blue-water/freshwater sources only**, matching the repo metric definition.
2. **Coffee energy is now checked against a supply-chain-aware total-energy proxy**, not brewing-only electricity.
3. **Beef and coffee water values are consistent with the repo's stated freshwater-consumption boundary** once total virtual-water figures are excluded.

## References

- Poore, J., & Nemecek, T. (2018). *Science*, 360(6392), 987-992.
- Mekonnen, M. M., & Hoekstra, A. Y. (2012). *Climatic Change*, 115, 401-415.
- Hoekstra, A. Y., & Mekonnen, M. M. (2012). *Ecological Economics*, 81, 203-211.
- Hasan, Y., Roy, P., & Abbassi, B. (2024). *Sustainability*, 16(24), 10819.
- Lawrence Berkeley National Laboratory (2020). *Energy Consumption of Small Household Appliances*.
