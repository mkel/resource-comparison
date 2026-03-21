# Architecture Plan: Resource Comparison Website

## 1. High-Level Architecture
The Resource Comparison Website is a single-page application (SPA) that visualizes pre-computed data. All calculations are performed upfront in the Jupyter notebook, and the website consumes the resulting `final_results.csv` along with source-of-truth CSVs for documentation and transparency.

```mermaid
graph TD
    A[Static CSV Files] --> B(Data Loader - PapaParse)
    B --> D(State Management - React Context/Zustand)
    D --> E(UI Layer - React)
    E --> F(Visualizer - Recharts)
    E --> G(Data Explorer - Tables/Modals)
    E --> H(Document Viewer - React-Markdown)
```

## 2. Core Modules

### 2.1 Data Loader (`src/lib/data-loader.ts`)
- Responsible for fetching `final_results.csv`, `activities.csv`, `assumptions.csv`, and `source_data.csv`.
- Normalizes and validates data types using TypeScript interfaces.
- Handles error states if files are missing or malformed.

### 2.2 Calculation Logic
- No calculation engine exists in the browser.
- All mathematical formulas and logic are implemented in the Jupyter notebook (`analysis.ipynb`).
- The website displays the pre-computed results directly from `final_results.csv`.

### 2.3 State Management (`src/state/`)
- Manages user interactions:
  - `activeMetric`: 'co2e' | 'energy' | 'water'
  - `visibleActivities`: Array of activity IDs
  - `selectedCategories`: Array of categories
  - `autoscalingEnabled`: Boolean
  - `detailedView`: Selected activity ID for the detailed "accordion" or modal view.

### 2.4 UI Components (`src/components/`)
- **Dashboard**: Main layout containing the chart and filters.
- **ChartContainer**: Wrapper for the Plotly.js chart with custom controls for zoom/autoscale.
- **Sidebar/Filters**: Category-based activity selection and metric toggles.
- **ActivityDetails**: Component to display background assumptions and source citations for a specific data point.
- **AssumptionList**: A searchable, beautiful table for all `assumptions.csv` entries.
- **SourceDataBrowser**: A searchable interface for `source_data.csv`.

## 3. Data Flow

1. **Initialization**: On page load, `DataLoader` fetches all CSV files, including `final_results.csv`.
2. **State Management**: Loaded data is stored in the application state (e.g., via Zustand).
3. **Filtering**: User selects categories/activities; the state updates, and the `ChartContainer` re-renders with the filtered data from `results`.
4. **Detailed View**: User clicks a data point; the `ActivityDetails` component retrieves the relevant assumptions and source data IDs from the state and displays them.
5. **Autoscaling**: If enabled, the chart component calculates new Y-axis bounds based on the max value of the currently filtered set.

## 4. Scalability & Extensibility
- **Adding Activities**: Add a row to `activities.csv` and re-run the Jupyter notebook. The updated `final_results.csv` will be automatically used by the website.
- **Modifying Assumptions**: Change values in `assumptions.csv` and re-run the Jupyter notebook.
