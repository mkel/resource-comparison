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
- **Charting Library**: **Recharts**
  - **Reasoning**: React components for bar charts with error bars, which show the central estimate and its range.

## 4. Data Processing
- **CSV Parsing**: **PapaParse**
  - **Reasoning**: Robust, fast CSV parser for the browser.
- **State Management**: **Zustand**
  - **Reasoning**: To manage global state for filtered activities, selected metrics, and current autoscaling status.
- **Calculation Engine**: None required in-browser. All calculations are performed in the Jupyter notebook (`analysis.ipynb`) and results are loaded from `final_results.csv`.

## 5. Build Tooling
- **Build Tool**: **Vite**
  - **Reasoning**: Extremely fast development server and optimized build process for modern web apps.
- **Static Hosting**: Compatible with GitHub Pages, Vercel, Netlify.

## 6. Content Management
- **Content Rendering**: **React-Markdown**
  - **Reasoning**: To render the background assumptions and scope documentation from Markdown files (`01_scope_and_assumptions.md`).
