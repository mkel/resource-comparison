# Work plan

This file defines the execution order for the project.

The goal is to keep the work reproducible, source-traceable, and internally consistent. Follow the steps in this order. Do not jump to final estimates before the raw source data, assumptions, and notebook structure are in place.

## Step 1: Read project files and lock scope

Read and follow:

1. `00_task.md`
2. `01_scope_and_assumptions.md`
3. `02_evidence_and_deliverables.md`
4. `03_output_schema.md`

Before collecting data, make sure the scope is understood correctly:

- activities are fixed unless explicitly extended later
- metrics are fixed: energy, CO2e, freshwater consumption
- inclusion and exclusion rules are fixed
- outputs must be reproducible from durable inputs plus notebook code

Do not silently narrow the scope because some quantities are hard to estimate.

## Step 2: Set up project structure

Create the working files required by the specification:

- `activities.csv`
- `source_data.csv`
- `assumptions.csv`
- `analysis.ipynb`
- `report.md`

If useful, also create a small helper directory such as:

- `figures/`
- `data/`
- `notes/`

The durable input files should be easy to inspect without running code.

## Step 3: Define activities first

Populate `activities.csv` before serious source collection.

For each activity:

- create a stable `activity_id`
- write a clear `activity_label`
- define the `functional_unit`
- describe the activity instance exactly as specified
- include baseline or variant fields where relevant

This prevents source rows from being collected against vague or shifting targets.

## Step 4: Build the source collection plan

Before gathering many sources, make a short source plan for each major topic area:

- average electricity CO2e intensity
- average electricity freshwater consumption
- network energy and data transfer intensity
- user-device marginal power for phone activities
- LLM inference energy and serving assumptions
- image generation resource use
- video generation resource use
- social media upload, storage, transcoding, analytics, recommendation, ad-tech overhead
- gasoline fuel use, well-to-wheel CO2e, and water use
- embodied infrastructure allocation
- training-share allocation for AI and recommender systems

Prefer stronger sources first:

1. academic papers
2. official technical documentation or primary engineering disclosures
3. credible industry reports with transparent methods
4. sustainability reports used cautiously
5. secondary commentary only when stronger evidence is unavailable

## Step 5: Gather raw source values into `source_data.csv`

Record raw numeric inputs as they are found.

Do this continuously during research rather than collecting citations informally first and structuring later.

For each row:

- preserve the original numeric value
- preserve the original unit
- add normalized working units and normalized values
- record exact source locator
- record page, table, figure, or section when possible
- add a short quote or close paraphrase of the specific claim used
- assign a quality tier
- mark whether the value is used in analysis

Do not collapse multiple source values into one row.

Do not hide source disagreements. Record competing values separately.

## Step 6: Record assumptions explicitly in `assumptions.csv`

As soon as a modeling choice is made, record it.

This includes:

- workload definitions
- token budgets
- model-family choices
- proxy choices
- interpolation rules
- range construction rules
- embodied-footprint allocation rules
- training-share allocation rules
- average Wi-Fi/mobile mix rules
- storage-horizon assumptions
- choice of central estimate method when sources conflict

Do not leave important assumptions only in prose or notebook comments.

## Step 7: Resolve activity-specific workload definitions

Before final calculations, ensure the activity definitions are concrete enough to compute.

Especially for:

### LLM activities
Define explicitly:

- representative model class
- provider choice or averaging method
- 10-message structure
- input token assumptions
- output token assumptions
- 2 web-search tool usages
- medium-effort vs high-effort handling
- any assumed extra reasoning compute

### Social media consumption
Define explicitly:

- 10-minute session
- 9 minutes of transmitted and decoded playback
- 30 skipped videos at 2 seconds each
- average of Wi-Fi and mobile conditions, unless separately modeled first and then averaged

### Upload activities
Define explicitly:

- upload size assumptions
- processing/transcoding assumptions
- 1-year storage horizon

### Car activity
Define explicitly:

- representative small gasoline car
- mixed real-world driving
- one occupant
- well-to-wheel treatment

If any activity still depends on a vague phrase, resolve it now and record the decision in `assumptions.csv`.

## Step 8: Build notebook sections before calculations

Structure `analysis.ipynb` clearly before filling in all details.

Recommended notebook sections:

1. project overview
2. imports and helper functions
3. load durable inputs
4. validation checks
5. source overview tables
6. global constants and conversions
7. activity-specific calculation sections
8. intermediate values table
9. final results table
10. uncertainty and confidence assignment
11. final report tables
12. visualizations
13. limitations and audit notes

Keep the notebook readable by a human reviewer.

## Step 9: Add validation checks early

Before doing serious calculations, validate the inputs:

- required files load correctly
- `activity_id` references are valid
- numeric fields parse correctly
- normalized units are present where needed
- referenced source IDs in assumptions exist
- required baseline activities exist

Fail early if the input structure is broken.

## Step 10: Compute global derived values first

Before per-activity calculations, derive the shared global quantities used across several activities.

Examples:

- average electricity CO2e intensity
- average electricity freshwater consumption
- average network energy intensity
- embodied infrastructure allocation factors
- standard conversion factors
- central/low/high rules where globally applied

Expose these clearly in the notebook as inspectable intermediate values.

## Step 11: Compute activity-specific intermediate values

For each activity, calculate the needed derived values from sources plus assumptions.

Examples:

- inferred LLM energy per conversation
- inferred LLM training-share per conversation
- inferred image-generation resource use
- inferred video-generation resource use
- upload pipeline overheads
- social-feed tracking/recommendation/ad-tech overhead
- fuel-use per 5 km trip
- water associated with gasoline production

Keep these results in an inspectable `intermediate_values` dataframe in the notebook.

Do not jump directly from raw sources to the final chart without exposing the intermediate logic.

## Step 12: Construct low, central, and high estimates

For each activity and each metric:

- create a low estimate
- create a central estimate
- create a high estimate

The method must be explicit.

Allowed approaches include:

- source range directly from literature
- scenario range from plausible low/high assumptions
- weighted central estimate from multiple sources
- proxy-based range widened to reflect uncertainty

Do not fabricate narrow ranges when evidence is weak.

## Step 13: Assign confidence levels

For each final estimate, assign:

- `high`
- `medium`
- `low`

Base the confidence on:

- source quality
- source agreement
- amount of proxy use
- sensitivity to assumptions
- uncertainty in allocation

Add a short confidence note explaining the main reason.

## Step 14: Build the final results dataframe

Create the long-format `final_results` dataframe in the notebook with:

- one row per activity × metric × estimate type
- canonical metric names
- confidence data
- trace links back to intermediate values and assumptions

All tables and charts must derive from this dataframe.

## Step 15: Generate report tables and figures programmatically

Generate from the notebook:

- activity overview table
- source evidence summary
- final comparison table
- digital-only comparison table
- uncertainty summary
- chart for energy
- chart for CO2e
- chart for freshwater consumption
- digital-only comparison visuals where scale is clearer

Do not manually retype final numbers into the report.

## Step 16: Write `report.md` last

Write the human-readable report only after the notebook results are stable.

The report should contain:

- objective
- methodology summary
- source-quality approach
- assumptions
- per-activity discussion
- final comparison discussion
- uncertainty and limitations
- interpretation of what dominates each activity
- explanation of where hidden costs matter most

The report should cite the same evidence base used in the notebook.

## Step 17: Audit traceability before finishing

Before considering the work complete, verify that a reviewer can move from:

- final chart
- to final result row
- to intermediate calculation
- to assumption and raw source value
- to original citation

without ambiguity.

Check especially that:

- all important factual claims are cited
- all computed numbers come from traceable inputs
- units are consistent
- no stale hand-entered values remain in report tables
- source conflicts were not hidden
- weakly supported values are clearly marked as such

## Step 18: Optional exports

If helpful, the notebook may export convenience artifacts such as:

- `intermediate_values.csv`
- `final_results.csv`
- figures as PNG or SVG

These are optional convenience outputs only. The canonical durable inputs remain:

- `activities.csv`
- `source_data.csv`
- `assumptions.csv`

The canonical computation remains:

- `analysis.ipynb`

## Execution priority rule

When tradeoffs arise, prioritize in this order:

1. traceability
2. methodological consistency
3. source quality
4. clear uncertainty handling
5. polish of presentation

A less polished but fully auditable result is better than a visually polished result with weak traceability.

## Stop conditions

Do not finalize the work until all of the following are true:

- activities are fully defined
- raw numeric source values are recorded
- assumptions are explicit
- notebook calculations run end-to-end
- final tables and charts are notebook-generated
- every final estimate has low/central/high and confidence
- the report is consistent with the notebook
- the audit trail from outputs back to sources is intact