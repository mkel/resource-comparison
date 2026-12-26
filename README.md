# Resource Comparison

A reproducible comparative estimate of the resource footprint of everyday digital and physical activities — energy (Wh), climate impact (g CO2e), and freshwater consumption (L).

**The goal is relative weight, not precision.** How does an hour of LLM chat compare to watching a Netflix movie? To eating a hamburger? To driving 5 km? These estimates are intentionally rough; what matters is order-of-magnitude intuition.

> **Data caveat:** Research and implementation were done by Claude Code. The data has not been independently verified by a human expert — take the numbers with a grain of salt. Contributions to data verification are welcome. Known problems that are not yet corrected in the numbers: [#7](https://github.com/mkel/resource-comparison/issues/7) to [#11](https://github.com/mkel/resource-comparison/issues/11).

---

## Activities covered

| Category | Activity |
|---|---|
| LLM chat | Light/medium model — 1 h session |
| LLM chat | Flagship/high-effort model — 1 h session |
| Image generation | 2K image |
| Video generation | 5 s @ 720p |
| Social media | Upload 10 images 2K (amortized over 1 yr) |
| Social media | Upload 30 s video (amortized over 1 yr) |
| Social media | Feed scroll — 1 h |
| Streaming | Netflix movie — 2 h, WiFi + 50″ LED TV |
| Gaming | PS5 multiplayer — 2 h, WiFi + 50″ LED TV |
| Transport | Car trip 5 km — gasoline (well-to-wheel) |
| Transport | Car trip 5 km — electric (well-to-wheel, avg grid) |
| Food | Hamburger — 100 g beef patty |
| Food | Hamburger — 100 g plant-based patty |
| Food | Coffee — 1 L black drip |

---

## Repo structure

```
activities.csv      — activity definitions, functional units, parameters
source_data.csv     — all raw numeric inputs with citations and quality tiers
assumptions.csv     — non-source choices (workload definitions, proxy rules, etc.)
analysis.ipynb      — loads inputs, computes estimates, generates charts + final_results.csv
final_results.csv   — computed output (low / central / high ranges per metric)
report.md           — written summary of findings
doc/                — methodology specs and scope rules
website/            — Vite/React frontend visualizing the results
```

## Methodology

- **Scope:** direct device power + backend compute/storage/networking + amortized embodied infrastructure + analytics/ad-tech overhead + amortized AI training share. Transport uses well-to-wheel. Device manufacturing and corporate overhead are excluded.
- **Electricity:** average grid mix (no green-tariff cherry-picking).
- **Uncertainty:** every estimate carries a low/central/high range and a confidence note.
- **Traceability:** every number traces to a cited source or an explicit assumption entry. The notebook is sufficient to recompute all outputs from the inputs.

Source quality hierarchy: academic papers > official technical docs > credible industry reports > sustainability reports > secondary commentary.

## Website

The `website/` directory is a Vite + React + Tailwind app that visualizes `final_results.csv`. Run it locally:

```bash
cd website
npm install
npm run dev
```

## Contributing

Data verification and error-checking contributions are welcome. If you spot a number that looks wrong, the best way to help is to:

1. Find the relevant row(s) in `source_data.csv` or `assumptions.csv`
2. Identify a stronger or conflicting source
3. Open a PR or issue with the source and your suggested correction

Methodology improvements and additional activities are also welcome — see `doc/` for the scope and schema specs.

## License

MIT
