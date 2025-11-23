# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `yarn dev`
  - Runs Vite dev server with HMR
  - Backend API available at `/api/*` (served by `server.mjs`)

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Emotion (CSS-in-JS) with `@emotion/react` and `@emotion/styled`
  - JSX pragma is configured to use Emotion (`jsxImportSource: "@emotion/react"`)
- **Routing**: React Router v7
- **Build Tool**: Vite 6
- **Backend**: Hono (lightweight server) in `server.mjs`
  - API endpoints prefixed with `/api/`
  - Backend is integrated via `@hono/vite-dev-server` plugin
- **Package Manager**: Yarn 4.6.0

## Architecture

### Routing Structure
- All routes are defined in [src/pages/Routes.tsx](src/pages/Routes.tsx)
- Uses `createBrowserRouter` from React Router
- Catch-all route redirects to home page

### Component Library
- Custom component library `tosslib` (local package from `tosslib.tgz`)
- Provides pre-built UI components (NavigationBar, TextField, ListRow, Tab, etc.)
- Import from `tosslib` directly

### Application Structure
- **Entry Point**: [src/main.tsx](src/main.tsx) - React app initialization
- **App Component**: [src/App.tsx](src/App.tsx) - Root component with global styles and portal provider
- **Pages**: Located in `src/pages/` directory

### Backend API
- Server logic in [server.mjs](server.mjs)
- Provides `/api/savings-products` endpoint returning array of savings product data
- Each product has: id, name, annualRate, minMonthlyAmount, maxMonthlyAmount, availableTerms

## Code Style & Linting

### TypeScript Configuration
- Strict mode enabled
- Base URL set to `src` for absolute imports
- No unused locals or parameters allowed
- Module resolution: Bundler

### ESLint Rules
- **Naming Conventions**:
  - Variables: camelCase, UPPER_CASE, or PascalCase
  - Functions: camelCase or PascalCase
  - Interfaces and Type Aliases: PascalCase
- **React**:
  - React Hooks rules strictly enforced
  - `css` prop is allowed (Emotion integration)
  - React import not required in JSX files
- **Other Rules**:
  - No `util.isArray` - use `Array.isArray` instead
  - Warning comments (TODO, FIXME, XXX, BUG) trigger warnings
  - No implicit coercion
  - Prefer `const` over `let`, no `var`
  - Must use curly braces for all control structures
  - Strict equality (`===`) required

### Prettier Configuration
- Print width: 120 characters
- Single quotes
- Trailing commas: ES5
- Tab width: 2 spaces
- Arrow function parens: avoid when possible

## Project Context

This is a "Frontend Fundamentals Mock Exam" project for building a Toss-style savings calculator application. The main page (`SavingsCalculatorPage`) includes commented-out sections for calculation results and product recommendations that are intended to be implemented.
