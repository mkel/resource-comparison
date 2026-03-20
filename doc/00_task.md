# Task

Produce a reproducible comparative estimate of the resource use of the specified activities across:

1. energy consumption
2. climate footprint as CO2e
3. freshwater consumption

Use the activity definitions, assumptions, boundaries, and inclusion/exclusion rules in `01_scope_and_assumptions.md`.

## Goal

Estimate, for each activity instance, a realistic total resource cost including both visible and hidden but reasonably attributable costs, such as device marginal power, network transmission, backend compute and storage, analytics, recommendation and ad-tech where relevant, amortized infrastructure embodied footprint, and small amortized training shares where specified.

This is not a full life-cycle assessment of everything around the activity. It is an activity-level attribution exercise: estimate the marginal and amortized resource use that can realistically be assigned to one instance of each activity.

## Required result for each activity

For each metric and each activity, provide:

- central estimate
- low-high plausible range
- confidence note

## Research requirements

Use multiple sources. Prefer:

- academic papers
- official technical reports
- credible engineering documentation
- sustainability reports only when methodologically useful and not treated as unquestionable ground truth

For AI model resource use and hidden social-media backend costs, use informed estimation where exact values are unavailable, but preserve the full reasoning trail and uncertainty.

## Source-quality and conflict-handling requirements

Use a clear source-quality hierarchy:

1. academic papers and primary technical literature
2. official technical documentation and official engineering disclosures
3. credible industry reports with transparent methodology
4. sustainability reports and public statements, used cautiously
5. secondary commentary only when no stronger evidence exists

If sources conflict:

- preserve the original conflicting values
- explain the selection, weighting, averaging, or rejection method
- reflect disagreement in the low-high range
- do not hide disagreement behind a single unexplained number

## Evidence and reproducibility requirements

Follow `02_evidence_and_deliverables.md` strictly.

Every numeric result must be traceable to cited source data and explicit calculations. Do not present any number that cannot be traced back to source values or clearly labeled assumptions.

Every numeric value used in the report must be traceable to either:

- a directly cited source value, or
- a derived value computed in the notebook from cited source values

Every estimate must preserve:

- raw source numbers
- units
- source citation
- transformation, normalization, interpolation, or proxy method used

The notebook must be sufficient for a reviewer to recompute the final tables and charts from the recorded inputs.

Do not invent precise values where evidence is weak; use explicit assumptions and mark them clearly.

## Output requirements

Deliver:

1. a written report in Markdown
2. a structured source-backed data table containing all raw numeric inputs used
3. a Jupyter notebook with all calculations
4. final comparison tables
5. human-readable visualizations

The report must be internally consistent, transparent about uncertainty, and easy to verify later.
