# Net Run Rate Calculator Modernization

## Current Status
- Successfully running locally using Docker Compose (LocalStack + Step Functions Local).
- Build successful using Node.js 22 with `--openssl-legacy-provider`.

## Goals
- [x] Modernize dependencies and build system.
- [x] Update Node.js runtime to 20.x.
- [x] Replace Webpack with a more modern bundler (esbuild).
- [x] Add unit tests.
- [x] Improve local development experience (automated setup script).
- [x] Modernize the code (ESM, better types).

## Technical Decisions
- Use `esbuild` for bundling Lambdas.
- Use `vitest` for testing.
- Update `template.yaml` to use modern Node.js runtimes.

## Work Done: Modernization Phase

This document summarizes the changes made to modernize the `net-run-rate-calculator` project.

### 1. Modernized Tech Stack
- **Runtime:** Upgraded Lambda functions to **Node.js 20.x**.
- **Build System:** Replaced the aging Webpack 4 setup with **esbuild**.
  - Enabled ESM (EcmaScript Modules) output.
  - Reduced build times from seconds to milliseconds.
- **Testing:** Introduced **Vitest** for unit testing.
  - Added test coverage for `calculateRunRateHandler`.
- **Language:** Migrated to **TypeScript 5.x** with modern `tsconfig.json` settings.

### 2. Rationalized Project Structure
- **Clean Architecture:** Separated "Entry Points" (Handlers) from "Business Logic" (Libs).
  - `src/libs/nrr.ts`: Core NRR calculation logic.
  - `src/libs/matches.ts`: Match generation and randomization logic.
  - Handlers are now thin wrappers that delegate to libraries.
- **Type Safety:** Consolidated all shared domain models and enums into `src/types.ts`.
- **Cleanup:** Removed legacy files:
  - `webpack.config.ts`
  - `.eslintignore`
  - `.npmignore`
- **Infrastructure:** Updated `template.yaml` and `state-machine.json` to use consistent account IDs (`000000000000`) and modern runtimes.

### 3. Enhanced Local Development
- **LocalStack:** Updated `docker-compose.yml` to use **LocalStack 3.0** (stable) and fixed volume mounting issues.
- **Setup Automation:** Overhauled `steps.sh` to:
  - Automatically clean up previous runs.
  - Build and zip handlers.
  - Use `aws lambda wait function-active-v2` to prevent race conditions during function creation.
  - Trigger a test execution immediately.

### 4. Documentation
- Created a comprehensive `README.md` with:
  - "Why this Sandbox?" rationalization.
  - Architecture diagram using Mermaid.
  - Clear getting started instructions.
- Added a `GEMINI.md` to track project state and goals for future AI collaborators.
