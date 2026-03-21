# Tech Stack Specification: Resource Comparison Website

## 1. Core Framework & Language
- **Language**: TypeScript (v5+)
- **Framework**: **React (v18+)**
  - **Reasoning**: Large ecosystem for UI components, state management, and data visualization.

## 2. UI Components & Styling
- **Styling**: **Tailwind CSS**
  - **Reasoning**: Utility-first CSS for rapid, modern, and consistent UI design.
- **Component Library**: **Shadcn/ui (Radix UI)**
  - **Reasoning**: Accessible, unstyled components that look great and are easy to customize.
- **Icons**: **Lucide React**

## 3. Data Visualization
- **Charting Library**: **Plotly.js** (via `react-plotly.js`) or **D3.js** (for custom visualization logic).
  - **Reasoning**: Plotly.js offers built-in zoom/pan, legend filtering, and complex chart types (bar charts with error bars, box plots) that are well-suited for displaying ranges and central estimates.

## 4. Data Processing
- **CSV Parsing**: **PapaParse**
  - **Reasoning**: Robust, fast CSV parser for the browser.
- **State Management**: **React Context API** or **Zustand**
  - **Reasoning**: To manage global state for filtered activities, selected metrics, and current autoscaling status.
- **Calculation Engine**: None required in-browser. All calculations are performed in the Jupyter notebook (`analysis.ipynb`) and results are loaded from `final_results.csv`.

## 5. Build Tooling
- **Build Tool**: **Vite**
  - **Reasoning**: Extremely fast development server and optimized build process for modern web apps.
- **Static Hosting**: Compatible with GitHub Pages, Vercel, Netlify.

## 6. Content Management
- **Content Rendering**: **React-Markdown**
  - **Reasoning**: To render the background assumptions and scope documentation from Markdown files (`01_scope_and_assumptions.md`).
