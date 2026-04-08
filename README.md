# Dashboard with Analytics - Internship Task Submission

## Approach & Explanation
I built a full-stack, premium dashboard using **Next.js**. I chose Next.js because it allows for an integrated frontend and backend API within a single repository, making it easy to fulfill the bonus requirement of adding a mock database while keeping the submission clean and easy to test. The UI uses **Vanilla CSS (CSS Modules)** to craft a bespoke, modern dark-mode aesthetic with glassmorphism and smooth micro-animations. I fetched the data from a custom API route (`/api/analytics`) using a client-side component to model real-world React data fetching practices.

## Technologies Used
*   **Framework:** Next.js (React)
*   **Styling:** Vanilla CSS (CSS Modules)
*   **Charts:** Recharts
*   **Icons:** Lucide-React
*   **Backend:** Next.js App Router API Routes

## Folder Structure
```text
dashboard-task/
├── src/
│   ├── app/
│   │   ├── api/analytics/   # Bonus Backend API endpoint to serve dummy data
│   │   │   └── route.js
│   │   ├── globals.css      # Premium dark theme color palette and typography
│   │   ├── layout.js        # Root layout with Geist font loading
│   │   ├── page.js          # Main Dashboard Client Component
│   │   └── page.module.css  # Responsive CSS Grid Layout for dashboard
│   ├── components/          # Reusable UI components
│   │   ├── Header/          # Top navigation bar with search and profile
│   │   ├── MetricCard/      # Analytics summary cards (Total Users, Sales, etc.)
│   │   ├── AnalyticsChart/  # Recharts implementation for revenue overview
│   │   └── DataTable/       # Recent transactions list
```

## How to Run Locally
1. Clone this repository or download the folder.
2. Ensure you have Node.js installed.
3. Open a terminal in the folder and run `npm install`.
4. Run the development server with `npm run dev`.
5. Open your browser and navigate to `http://localhost:3000`.
