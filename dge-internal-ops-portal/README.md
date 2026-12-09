# DGE Internal Operations & Catalogue Portal (`dge-internal-ops-portal`)

A clean, modular **TypeScript** web application for browsing the product catalogue, filtering items by category/availability, and submitting validated internal replenishment requests.

## Highlights
- **TypeScript Domain Logic (`src/catalogue.ts`):** Pure, testable functions for catalogue filtering, stock status classification, and order validation.
- **Interactive UI (`index.html` + `src/catalogue.ts`):** Responsive catalogue grid, real-time search, and internal order submission feedback.
- **Automated Tests & CI:** Unit tests executed with Node's built-in test runner (`node --test`) and GitHub Actions workflow.

## Quickstart
```bash
npm install
npm test
npm run build
```
