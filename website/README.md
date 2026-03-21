# Resource Comparison Website

Interactive visualization of the environmental impact (CO₂e, energy, freshwater) of 12 human activities.

## Prerequisites

The following CSV/markdown files must exist in the **project root** (one level above `website/`):

- `final_results.csv`
- `activities.csv`
- `source_data.csv`
- `assumptions.csv`
- `doc/01_scope_and_assumptions.md`

These are generated/curated by the Jupyter notebook (`analysis.ipynb`). Run the notebook first.

## Development

```bash
cd website
npm install
npm run dev
```

The dev server copies CSV data files from `../` on the fly via `vite-plugin-static-copy`.

## Build

```bash
npm run build
```

Output lands in `dist/`. The `dist/data/` directory will contain all 5 data files.

## Preview built site

```bash
npm run preview
```

## Tests

```bash
npm test
```

## Tech stack

React 18 + TypeScript 5 + Vite + Tailwind CSS + Shadcn/ui + Recharts + PapaParse + Zustand
