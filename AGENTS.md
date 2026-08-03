# AGENTS.md

## Project Understanding

`resume-builder` is a React 19 single-page app created with Create React App.
Despite the repo name, the current implementation is still the stock CRA starter.
There is no resume-builder domain logic yet: no forms, templates, routing, backend,
storage, export flow, auth, or API integration.

## Full Project Description

This project is intended to become a browser-based resume builder where users
can enter resume details, preview a formatted resume, and eventually export or
save the result. The present codebase only provides the React app shell needed
to build that product: a root HTML page, a React entry point, one default `App`
component, CSS files, starter tests, and npm scripts.

The next meaningful product work should replace the default CRA screen with the
core resume-building experience. Likely first pieces are personal details,
work experience, education, skills, a live preview, and project-specific app
metadata. Add persistence, templates, PDF/export, routing, or backend services
only when the user asks or the UI needs them.

## Current Runtime Flow

- `public/index.html` provides the HTML shell and `<div id="root"></div>`.
- `src/index.js` creates the React root, wraps the app in `React.StrictMode`, and renders `App`.
- `src/App.js` imports `src/logo.svg` and `src/App.css`, then renders the default CRA screen.
- `src/reportWebVitals.js` is present but inactive because `reportWebVitals()` is called without a logger.
- `src/setupTests.js` enables `@testing-library/jest-dom` matchers for Jest tests.

## File Map

- `src/App.js`: only application component right now.
- `src/App.css`: component-level styles for the default CRA screen.
- `src/index.css`: global body and code font defaults.
- `src/App.test.js`: current smoke test for the "Learn React" link.
- `public/index.html`: document title, meta tags, favicon links, and root node.
- `public/manifest.json`: PWA metadata; still says "React App" / "Create React App Sample".
- `README.md`: default CRA README, not project-specific documentation yet.
- `package.json`: npm scripts, dependencies, ESLint config, and browser targets.
- `package-lock.json`: npm lockfile; this repo uses npm.

## Commands

- `npm start` starts the dev server at `http://localhost:3000`.
- `npm test -- --watchAll=false` runs the Jest/React Testing Library tests once.
- `npm run build` creates the production build in `build/`.

## Tech Stack

- React `^19.1.0`
- React DOM `^19.1.0`
- Create React App via `react-scripts` `5.0.1`
- Testing Library packages for React/Jest DOM/user events
- `web-vitals` for optional performance reporting

## Change Guidelines

- Keep early work in `src/App.js`, `src/App.css`, and `src/App.test.js` until the UI is large enough to split.
- Use simple function components and plain CSS before adding abstractions or styling libraries.
- Update `src/App.test.js` whenever visible behavior changes.
- When turning this into a real resume builder, replace CRA defaults in `public/index.html`, `public/manifest.json`, `README.md`, and the default React logo/assets.
- Do not edit `node_modules/`.
- Do not run `npm run eject` unless explicitly requested.
- Only change `package.json` or `package-lock.json` when dependencies or scripts actually change.
