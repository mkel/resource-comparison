# Output schema requirements

This file defines the durable input schemas and the notebook-generated output schemas for the analysis.

The goal is to keep the project lean, auditable, and easy to extend later.

## Core design principle

Only store as files the data that should remain stable across reruns:

- activity definitions
- raw source-backed numeric inputs
- explicit assumptions

Do **not** require committed CSV files for computed intermediate values or final results. Those should be produced by the Jupyter notebook from the durable inputs, so they do not become stale when inputs change.

If useful, the notebook may optionally export computed tables for inspection, but those exports are convenience artifacts, not canonical inputs.

## General rules

- Use UTF-8.
- Use snake_case column names.
- Keep numeric fields numeric.
- Put units in explicit unit columns.
- Keep one observation per row unless explicitly stated otherwise.
- Use stable IDs.
- Leave missing values empty or null.
- Do not duplicate the same source metadata in multiple files unless there is a clear need.

## Required durable files

The analysis must define and use these structured input files:

1. `activities.csv`
2. `source_data.csv`
3. `assumptions.csv`

The analysis must also include:

4. `analysis.ipynb`

The notebook must read the durable inputs, compute intermediate values, compute final results, and generate the report tables and figures programmatically.

---

## 1) `activities.csv`

Purpose: define each activity being compared, including future-added activities.

### Required columns

- `activity_id`
  - stable unique identifier
  - examples:
    - `llm_light_medium_10msg`
    - `llm_flagship_high_10msg`
    - `image_gen_2k`
    - `video_gen_5s_720p`
    - `social_upload_image_2k_1y`
    - `social_upload_video_5s_720p_1y`
    - `social_feed_10min`
    - `gasoline_car_5km`
- `activity_label`
  - short human-readable label for tables and figures
- `activity_category`
  - examples:
    - `llm_chat`
    - `image_generation`
    - `video_generation`
    - `social_upload`
    - `social_consumption`
    - `transport`
- `activity_description`
  - longer description of the activity instance
- `functional_unit`
  - examples:
    - `one 10-message conversation`
    - `one generated image`
    - `one generated 5-second video`
    - `one upload stored for 1 year`
    - `one 10-minute session`
    - `one 5 km trip`
- `baseline_or_variant`
  - examples: `baseline`, `variant`
- `parent_activity_id`
  - optional; used when a row is a variant of another activity
- `notes`

### Optional columns

Add these only when relevant to a given activity:

- `domain`
  - examples: `digital`, `transport`
- `duration_seconds`
- `storage_duration_days`
- `network_condition`
  - examples: `wifi`, `mobile`, `average_mix`
- `model_family`
- `resolution`
- `distance_km`

### Guidance

- Every downstream computation must reference `activity_id`.
- Future activities should be added as new rows, not by changing existing rows.
- Keep this file focused on activity identity and scenario definition, not on numeric source values.

---

## 2) `source_data.csv`

Purpose: store all raw or directly extracted numeric source inputs used in the analysis.

This file already carries the citation information needed for traceability, so a separate `citations.csv` is not required.

### Required columns

- `source_value_id`
  - unique identifier for this source datum
- `activity_id`
  - may be empty if the source is global and reused across multiple activities
- `parameter_group`
  - examples:
    - `electricity_intensity`
    - `water_intensity`
    - `llm_inference_energy`
    - `network_energy`
    - `data_center_embodied`
    - `fuel_emissions`
    - `social_recommendation_overhead`
- `parameter_name`
  - precise name of the source value
- `value_numeric`
  - value exactly as found in the source
- `unit_original`
- `unit_normalized`
- `value_normalized`
- `normalization_formula`
  - blank if not applicable
- `source_title`
- `source_author`
- `source_year`
- `source_type`
  - examples:
    - `academic_paper`
    - `official_doc`
    - `engineering_doc`
    - `sustainability_report`
    - `industry_report`
    - `database`
- `source_locator`
  - URL, DOI, ISBN, or other stable identifier
- `accessed_date`
- `page_or_section`
  - exact page, table, figure, section, or line reference if known
- `extracted_text`
  - short quote or close paraphrase of the exact claim used
- `quality_tier`
  - source-quality tier used in the methodology
- `used_in_analysis`
  - boolean
- `notes`

### Guidance

- Keep the original source value and the normalized working value both visible.
- Do not overwrite `value_numeric` with converted values.
- If one source contributes several numeric inputs, store them as separate rows.
- If a source was reviewed but not used, it may still be recorded with `used_in_analysis = false`.

---

## 3) `assumptions.csv`

Purpose: record all explicit non-source assumptions, proxy choices, interpolation rules, and modeling decisions.

Anything not directly coming from a cited source should appear here.

### Required columns

- `assumption_id`
  - unique identifier
- `activity_id`
  - may be empty for global assumptions
- `assumption_type`
  - examples:
    - `scenario_definition`
    - `proxy_choice`
    - `interpolation_rule`
    - `range_rule`
    - `allocation_rule`
    - `model_selection`
    - `token_budget`
    - `storage_horizon`
    - `network_mix`
- `assumption_name`
- `assumption_value`
  - text or numeric represented as text
- `unit`
  - blank if not relevant
- `rationale`
- `based_on_source_value_ids`
  - comma-separated IDs where relevant
- `uncertainty_impact`
  - examples: `low`, `medium`, `high`
- `notes`

### Guidance

- Proxy substitutions must be recorded here.
- If a modeling choice materially affects the result, record it here even if it is also described in prose.
- Keep assumptions explicit rather than burying them inside notebook code comments only.

---

## Notebook-generated tables

The notebook must compute derived values and final results from the durable inputs.

These are required **logical outputs**, but they do **not** need to be committed as canonical CSV files.

The notebook may display them, print them, save them temporarily, or export them as optional artifacts if helpful.

---

## 4) `intermediate_values` dataframe

Purpose: hold derived values that are used in final calculations.

### Required columns

- `intermediate_value_id`
- `activity_id`
  - may be empty for global derived values
- `parameter_group`
- `parameter_name`
- `value_numeric`
- `unit`
- `formula_description`
  - human-readable summary
- `source_value_ids`
  - comma-separated if multiple
- `assumption_ids`
  - comma-separated if multiple
- `notes`

### Examples

- average electricity CO2e intensity
- weighted average network energy per GB
- inferred LLM energy per conversation under the selected token budget
- amortized embodied infrastructure share per activity
- social-feed overhead multiplier

### Guidance

- This is where combinations of multiple raw source values become inspectable.
- The notebook should show this table clearly enough that a reviewer can debug or inspect it.

---

## 5) `final_results` dataframe

Purpose: hold the final comparable results in long format.

### Required columns

- `result_id`
- `activity_id`
- `metric`
  - one of:
    - `energy_wh`
    - `co2e_g`
    - `water_l`
- `estimate_type`
  - one of:
    - `low`
    - `central`
    - `high`
- `value_numeric`
- `unit`
- `confidence_level`
  - one of:
    - `high`
    - `medium`
    - `low`
- `confidence_note`
- `calculation_summary`
  - short human-readable description
- `intermediate_value_ids`
  - comma-separated
- `assumption_ids`
  - comma-separated
- `notes`

### Guidance

- Use one row per activity × metric × estimate_type.
- Keep this in long format so new activities can be added later without redesign.
- The report tables and figures should be generated from this dataframe programmatically.

---

## Canonical metric encoding

Use these canonical metric names in notebook-generated outputs:

- `energy_wh`
- `co2e_g`
- `water_l`

If alternative units are shown in the report or plots, derive them from these canonical stored values.

---

## Standard confidence encoding

Use these values:

- `high`
- `medium`
- `low`

### Interpretation

- `high`: strong primary evidence, low modeling uncertainty, little proxy use
- `medium`: some proxying or source disagreement, but still reasonably constrained
- `low`: substantial proxying, weak direct evidence, or major uncertainty in allocation

The `confidence_note` must briefly explain the main reason for the assigned confidence.

---

## Report and visualization rule

The notebook must generate the report tables and figures from the computed dataframes, not by manually retyping numbers.

Recommended outputs derived from the notebook:

1. activity overview table
2. source evidence summary table
3. final comparison table
4. digital-only comparison table
5. uncertainty summary table
6. comparison charts for energy, CO2e, and water
7. digital-only charts where scale is clearer

This keeps the outputs consistent when any input value changes.

---

## Minimum validation checks

The notebook should validate at least the following:

- all `activity_id` values referenced in `source_data.csv` exist in `activities.csv`, unless intentionally global
- all `activity_id` values referenced in `assumptions.csv` exist in `activities.csv`, unless intentionally global
- all `source_value_ids` referenced by assumptions exist
- all required metrics exist for every baseline activity in `final_results`
- every final result has a confidence level and note
- numeric fields are parseable as numeric
- canonical metric names and estimate types are respected

---

## Summary principle

The canonical durable data is:

- `activities.csv`
- `source_data.csv`
- `assumptions.csv`

The canonical calculations are in:

- `analysis.ipynb`

Intermediate values and final results should be generated from those inputs each run, so the project stays auditable and does not accumulate stale computed CSV files.