# Personal Website

A personal portfolio site built with React and Vite. The project currently includes a single-page layout with anchored sections, a custom animated navigation bar, and a hero section that rotates through short identity tags.

## Stack

- React 19
- Vite
- React Router DOM
- ESLint

## Current Features

- Full-screen section-based landing page
- Sticky navigation with active section tracking
- Mouse-follow hover effect in the nav
- Smooth scrolling between sections
- Hero section with rotating text and profile image

## Project Structure

```text
src/
  assets/         Images and logos used across the site
  components/     Shared UI like the nav and hero content
  pages/          Page components for future expansion
  App.jsx         Main single-page layout
  main.jsx        App entry point
  index.css       Global styles
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Status

The homepage and navigation are implemented. The `Skills`, `Projects`, `Resume`, and `Contact` sections are present in the layout and ready to be expanded with full content.
