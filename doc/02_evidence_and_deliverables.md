# Evidence, calculation, and deliverable requirements

## 1. Source traceability

Every numeric input used in the analysis must be recorded in a structured table with at least these fields:

- id
- activity
- metric category
- parameter name
- numeric value
- unit
- source title
- source URL or stable citation identifier
- publication year or access date
- exact quote or paraphrased extracted claim
- notes on how the value is used

If a value is normalized or converted, also record:

- original unit
- converted unit
- conversion formula

## 2. Citation rules

The written report must cite the actual sources used for all important factual claims and all numeric inputs.

The notebook must also contain citations or source references near the cells where source values are defined or imported.

If multiple source values are combined into an average, weighted average, range, interpolation, or scenario estimate, the original values must remain visible in the notebook and in the structured data table.

## 3. Calculation rules

All calculations must be performed in the Jupyter notebook.

The notebook must show:

- raw source values
- data cleaning and normalization
- unit conversions
- assumptions
- intermediate calculations
- final central estimates
- low-high ranges
- confidence notes

If interpolation, extrapolation, or proxy estimation is used, label it explicitly and explain why.

Do not hide logic in prose only. The numeric path from source values to results must be executable and inspectable.

## 4. Deliverables

Produce these outputs:

### A. `report.md`
A human-readable report containing:

- methodology summary
- source-quality approach
- assumptions
- per-activity results
- uncertainty discussion
- comparison analysis
- limitations

### B. `source_data.csv` or `source_data.parquet`
A table of all raw numeric inputs and metadata for traceability.

### C. `analysis.ipynb`
A Jupyter notebook that reproduces all calculations and figures.

### D. `final_results.csv`
A structured table containing, for each activity and metric:

- central estimate
- low estimate
- high estimate
- confidence note
- key assumptions

### E. figures
Human-readable tables and visualizations, saved as image files and also displayed in the notebook.

## 5. Visualization requirements

Create clear visualizations that make the comparison easy to interpret.

At minimum include:

- one comparison chart for all activities by energy
- one comparison chart for all activities by CO2e
- one comparison chart for all activities by freshwater consumption
- one digital-only comparison view, since the gasoline car may dominate scale
- uncertainty ranges shown visually where possible

Avoid misleading scales. Label units clearly.

## 6. Handling conflicting or weak evidence

Where sources conflict:

- keep the original values visible
- explain the selection, averaging, or weighting method
- reflect disagreement in the low-high range

Where direct evidence is unavailable:

- use the best available proxy
- label it as proxy-based
- explain why it is reasonable
- lower the confidence note accordingly

Do not fabricate precise numbers for unavailable quantities.

## 7. Confidence notes

Each final estimate must include a short confidence note, such as:

- high confidence
- medium confidence
- low confidence

The note must reflect source quality, agreement between sources, and how much proxy estimation was required.

## 8. Reproducibility standard

A reviewer should be able to inspect the source table and notebook and understand exactly how each final number was produced.

The work must be auditable from final result back to raw source values.

## 9. Final quality bar

The final package must satisfy all of the following:

- all important factual claims are cited
- all numeric values used in calculations are traceable to sources or explicit assumptions
- all derived values are reproducible in the notebook
- all units are shown clearly and consistently
- averages, ranges, interpolations, and proxies remain inspectable back to the original source values
- the report is readable by a human and the notebook is auditable by a technical reviewer
- final tables and figures are easy to interpret visually

