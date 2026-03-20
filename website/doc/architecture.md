# Architecture Plan: Resource Comparison Website

## 1. High-Level Architecture
The Resource Comparison Website is a single-page application (SPA) following a client-side computation model. Data is stored as static CSV files and loaded on demand.

```mermaid
graph TD
    A[Static CSV Files] --> B(Data Loader - PapaParse)
    B --> C(Calculation Engine - TypeScript)
    C --> D(State Management - React Context/Zustand)
    D --> E(UI Layer - React)
    E --> F(Visualizer - Plotly/D3)
    E --> G(Data Explorer - Tables/Modals)
    E --> H(Document Viewer - React-Markdown)
```

## 2. Core Modules

### 2.1 Data Loader (`src/lib/data-loader.ts`)
- Responsible for fetching `activities.csv`, `assumptions.csv`, and `source_data.csv`.
- Normalizes and validates data types using TypeScript interfaces.
- Handles error states if files are missing or malformed.

### 2.2 Calculation Engine (`src/lib/calculator.ts`)
- Implements the mathematical formulas and logic from the project's analytical model.
- Processes raw `source_data` and applies `assumptions` to calculate central, low, and high estimates for each activity and metric.
- Supports adding new activity categories by defining new calculation pathways.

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

1. **Initialization**: On page load, `DataLoader` fetches all CSV files.
2. **Computation**: `Calculation Engine` processes all activities based on the loaded data and stores the calculated results in the application state.
3. **Filtering**: User selects categories/activities; the state updates, and the `ChartContainer` re-renders with the filtered data.
4. **Detailed View**: User clicks a data point; the `ActivityDetails` component retrieves the relevant assumptions and source data IDs, looks them up in the state, and displays them in a modal or accordion.
5. **Autoscaling**: If enabled, the chart component calculates new Y-axis bounds based on the max value of the currently filtered set.

## 4. Scalability & Extensibility
- **Adding Activities**: Simply add a row to `activities.csv`. If it falls into an existing category (e.g., `llm_chat`), the engine handles it automatically.
- **Adding Categories**: Requires adding a new calculation strategy in the `Calculation Engine`.
- **Modifying Assumptions**: Change values in `assumptions.csv`; the website recalculates results on the next load.
