# AI Output Dashboard

A minimalist dashboard built with Next.js 15 App Router that connects to an LLM to generate structured business insights.

## Features

- **Dynamic AI Generation**: Uses `text.pollinations.ai` (free, keyless API) to dynamically generate structured JSON insights based on a selected category.
- **Structured Rendering**: Gracefully parses the LLM JSON response and renders it into clean, distinct UI components (Summary, Key Findings, Risks, Recommendation).
- **History Management**: Keeps track of your previously generated insights in React State, allowing you to instantly switch back to a previous insight without re-fetching.
- **Premium UI**: Built with Tailwind CSS, featuring dark mode, glassmorphism, pulse loading skeletons, and smooth transitions.

## Screenshots

| Initial State | Filled State |
| :---: | :---: |
| ![Initial Dashboard](./samples/initial-dashboard.png) | ![Insights Generated](./samples/insights-generated.png) |

## Getting Started

1. Navigate to the directory:
   ```bash
   cd ai-output-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Deployment

Since this project utilizes a Next.js API route (`app/api/insights/route.ts`), it cannot be hosted statically on GitHub Pages. 

The easiest and officially recommended way to deploy this is via [Vercel](https://vercel.com/new). Just link your GitHub account, select this repository, and it will deploy for free with zero configuration.
