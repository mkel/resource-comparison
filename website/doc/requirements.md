# Requirement Specification: Resource Comparison Website

## 1. Project Overview
The Resource Comparison Website is a static, interactive tool designed to visualize the environmental impact (CO2e, energy, water) of various human activities. It uses CSV-based data sources (`activities.csv`, `assumptions.csv`, `source_data.csv`) and performs calculations on the fly in the browser to ensure transparency and extensibility.

## 2. Functional Requirements

### 2.1 Data Management & Extensibility
- **CSV as Source of Truth**: The website must load and parse `activities.csv`, `assumptions.csv`, and `source_data.csv`.
- **On-the-fly Calculations**: All final results (central estimate, low-high range) must be computed in the browser using the logic currently defined in the project (Jupyter notebook equivalent).
- **Minimal Hardcoding**: Adding a new activity to `activities.csv` or a new data point to `source_data.csv` should reflect on the website without code changes.
- **Dynamic Calculation Engine**: The engine must handle different calculation pathways for various activity categories (e.g., digital, transport, food).

### 2.2 Visualization & Interaction
- **Interactive Comparison Chart**:
    - Display results for multiple activities simultaneously.
    - Support toggling between different metrics (CO2e, Energy, Water).
    - Show central estimates along with confidence intervals/ranges (min-max).
- **Zoom & Pan**: Users must be able to zoom into specific parts of the visualization to compare activities with vastly different scales (e.g., comparing a chat message to a car trip).
- **Filtering**:
    - Select/deselect specific activities.
    - Filter by activity categories (e.g., "digital", "transport", "food").
    - Filter by cost components (e.g., "direct device use", "backend compute", "embodied infrastructure", "training share").
- **Autoscaling**: Provide an optional feature to autoscale the Y-axis (and X-axis if applicable) based on the currently filtered set of activities to maintain readability.

### 2.3 Documentation & Data Transparency
- **Background & Assumptions**: Display the contents of `01_scope_and_assumptions.md` or equivalent content in a readable format.
- **Data Point Details**: For every data point in the visualization, provide access to:
    - Background assumptions used in its calculation.
    - Specific data sources (citations, authors, years, extracted text, URL).
    - Method: Popup, "accordion-type" data box, or navigation to a detailed view.
- **Source Data View**: A dedicated section to browse all raw assumptions and source data in a "nice and beautiful" table/grid.

## 3. Non-Functional Requirements

### 3.1 User Interface (UI) & User Experience (UX)
- **Modern & Clean Design**: Use a contemporary UI framework/library (e.g., Tailwind CSS, Radix UI, or Shadcn/ui).
- **Responsive**: The website must work well on desktops, tablets, and mobile devices.
- **Accessibility**: Follow WCAG 2.1 guidelines for contrast, keyboard navigation, and screen reader support.
- **Fit data to screen**: The website should not require horizontal scrolling. In the visualization, the list of activities (that can grow and shrink) should be as rows, not as columns, so scrolling happens vertically.

### 3.2 Performance
- **Static Site Performance**: Fast initial load and smooth interactions even with complex visualizations.
- **Calculation Efficiency**: Browser-side calculations should not cause noticeable UI lag.
- **TreeShaking**: Minimize bundle size by removing unused code.

### 3.3 Reliability
- **Data Integrity**: Ensure calculations match the results produced by the Jupyter notebook.
- **Graceful Error Handling**: Handle missing data or malformed CSV entries without crashing the UI.

## 4. Constraint & Scope
- **Implementation Language**: TypeScript.
- **Static Hosting**: The final output must be hostable as a static site (e.g., GitHub Pages, Vercel, Netlify).
- **No Backend**: No server-side database or API; all data is served as static CSV files.
