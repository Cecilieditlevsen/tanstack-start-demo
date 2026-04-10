# OpenCode.md

## Build, Lint, Test Commands

- **Build project:** `pnpm run build`
- **Start development server:** `pnpm run dev`
- **Preview build:** `pnpm run preview`
- **Run all tests:** `pnpm run test`
- **Run single test:** `pnpm run test -- {test-name}`  
- **Lint project:** `pnpm run lint`
- **Format code:** `pnpm run format`

## Code Style Guidelines

### Imports
- Use organized imports (sorting tool enabled in Biome).
- Leverage `#/*` aliases for simpler imports.

### Formatting
- Indentation: Tabs
- Quote style: Double quotes for JavaScript

### Types
- Fully type code with TypeScript.
- Strictly define props and return types where applicable.

### Naming Conventions
- Components: PascalCase (e.g., `MyComponent`).
- Variables: camelCase (e.g., `myVariable`).
- Constants: UPPER_SNAKE_CASE (e.g., `MY_CONSTANT`).

### Error Handling
- Ensure robust error boundaries for React components.
- Always log and handle errors gracefully in server functions.