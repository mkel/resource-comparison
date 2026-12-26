# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a reproducible research project estimating and comparing resource use (energy, CO2e, freshwater) of 14 defined activities — LLM conversations, image/video generation, social media use, gaming, streaming, driving, and physical-world comparators (hamburger, coffee). The goal is a fully traceable, uncertainty-quantified analysis with durable input files and a Jupyter notebook that generates all outputs programmatically.

## Core Deliverables

Three durable input files (hand-curated, source-controlled):
- `activities.csv` — the activities with stable IDs, labels, functional units, and parameters
- `source_data.csv` — all raw numeric source inputs with citation metadata and quality tiers
- `assumptions.csv` — all non-source choices (workload definitions, token budgets, proxy rules, etc.)

One computation file:
- `analysis.ipynb` — loads and validates the three input files, computes all estimates, generates `final_results.csv` and all visualizations

One report:
- `report.md` — written last, generated from notebook outputs

## Key Methodology Rules

**Metrics:** Energy in Wh, CO2e in grams, freshwater consumption (not withdrawal) in liters.

**Scope:** Include direct device power, backend compute/storage/networking, data center embodied footprint (amortized), analytics/tracking/ad-tech, AI training (amortized share), and for the car: well-to-wheel emissions. Exclude device manufacturing and corporate overhead.

**Electricity:** Use average grid mix — never cherry-pick green grids.

**Source quality hierarchy:** academic papers > official technical docs > credible industry reports > sustainability reports > secondary commentary. Every number must trace back to a source or an explicit assumption entry.

**Estimates:** Always provide low/central/high ranges with confidence levels. Do not report point estimates without uncertainty bounds.

## Spec Documents

- `doc/00_task.md` — task definition
- `doc/01_scope_and_assumptions.md` — inclusion/exclusion rules
- `doc/02_evidence_and_deliverables.md` — citation and reproducibility requirements
- `doc/03_output_schema.md` — CSV column schemas and notebook structure
- `doc/04_source_collection_plan.md` — best-available sources for each major topic area (output of Step 4)

## Website

The web frontend is in `website/`; its specs are in `website/doc/` (architecture, requirements, tech stack). It shows the final results from the notebook, the input files and `report.md`.

## Developer guidelines

- Never use console.log(), always use a proper logger.
- Handle and log errors.
- Use strict types. Avoid using `any`.
- Use ESLint + Prettier.
- All code must be unit tested. Test error scenarios, too.
- Keep the code clean and DRY.
- Extract common code into reusable functions or components instead.

## IMPORTANT agent instructions
When running Python (python or python3) code, write it to a temporary .py file in temp directory and execute that file 
rather than using python3 -c with inline code. DO NOT USE `python3 -c` to execute inline code. 
This avoids permission check false positives on multiline strings. 