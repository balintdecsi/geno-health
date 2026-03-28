# Geno Health Portal

A frontend for **GenoHealth**, a risk-stratified early detection concept that turns genetic information into structured clinical context. The portal presents polygenic risk and related health categories so patients and clinicians can explore genetic vulnerability, pharmacology, hereditary conditions, and ancestry in one place.

This repository is a **single-page application** built with React and Vite. Data shown in the demo is **static / illustrative** (for example, sample disease detail and PRS-style narratives). It is not a medical device and does not replace professional advice.

## What you can do in the app

- **Sign in** to a demo session and open the **dashboard** with category tiles (genetic vulnerability, pharmacology, hereditary conditions, ancestry).
- **Genetic vulnerability**: browse conditions, open disease detail pages with educational copy and risk framing consistent with the product story (secondary prevention and monitoring, not definitive diagnosis).

The broader product vision—an AI-assisted agent that combines PRS, age, and symptom check-ins to surface possible warning signs early—is described in `agent_steps.md`. This codebase focuses on the **portal UI** for that narrative.

## Prerequisites

- **Node.js** 18 or newer (20 LTS recommended)
- **npm** (comes with Node)

## Local setup

From the repository root:

```bash
npm install
npm run dev
```

The dev server listens on **port 8080** and binds to all interfaces (`::`), so open:

**http://localhost:8080**

### Demo login

Authentication is a **frontend-only demo**: after submit, the app stores a flag in `sessionStorage` and redirects to the dashboard.

| Field    | Value  |
| -------- | ------ |
| Username | `USER` |
| Password | `PASS` |

Use **Sign Out** in the header to clear the session and return to the login page.

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start Vite dev server (HMR)          |
| `npm run build`    | Production build to `dist/`          |
| `npm run build:dev`| Production build, development mode   |
| `npm run preview`  | Serve the production build locally   |
| `npm run lint`     | Run ESLint                           |
| `npm test`         | Run Vitest once                      |
| `npm run test:watch` | Vitest in watch mode              |

End-to-end tests use **Playwright** (`playwright.config.ts`); run them with `npx playwright test` after installing browsers if you use that workflow.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** and **shadcn/ui** (Radix primitives)
- **React Router**, **TanStack Query**, **Framer Motion**, **Recharts** (where used in the UI)

## Environment variables

The app does not require environment variables for local development. A `.env` file is listed in `.gitignore` so you can add secrets or `VITE_*` variables later without committing them.
