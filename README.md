# 🏏 Net Run Rate (NRR) Calculator Sandbox 🏏

A modernized, local-first sandbox for experimenting with **AWS Step Functions** and **Lambda** using Node.js, TypeScript, and LocalStack.

## Forked from
https://github.com/vikasgarghb/net-run-rate-calculator

## Why this Sandbox?

Net Run Rate is a notoriously fiddly calculation in cricket. This project provides a controlled environment to:

1.  **Master Step Functions:** Understand state transitions, task orchestration, and data passing between Lambdas without incurring AWS costs.
2.  **Local-First Development:** Experience a high-velocity development loop using **LocalStack** and **Step Functions Local**. No "waiting for deploy" to test logic changes.
3.  **Modern Tooling:** A "gold standard" setup featuring:
    *   **esbuild:** For near-instant bundling of TypeScript Lambdas.
    *   **vitest:** For blazing-fast unit testing.
    *   **Node.js 20+:** Utilizing modern ESM and latest runtime features.
4.  **Complex Logic Testing:** NRR requires handling edge cases like "all-out" scenarios (where the full quota of overs is used regardless of when the team was bowled out). This sandbox is pre-configured to simulate these scenarios.

---

## Architecture

The workflow is a linear pipeline. In its current "Sandbox" state, it is optimized for simplicity and happy-path testing. 🏏🏟️

```mermaid
stateDiagram-v2
    [*] --> CreateMatches
    CreateMatches --> CalculateRunRate
    CalculateRunRate --> [*]

    state CreateMatches {
        direction ltr
        Task1: 🎲 Randomize Scores
        Task2: 📊 Generate Match Data
    }
    state CalculateRunRate {
        direction ltr
        Calc1: ➕ Aggregate Runs/Overs
        Calc2: 📉 Compute NRR
    }
```

---

## Error Handling & Reliability

### Current State: Fail-Fast
Currently, this sandbox implements a **Fail-Fast** strategy with no built-in redundancy.
- **No Retries:** If a Lambda fails (timeout, memory, or logic error), the execution stops immediately.
- **No Catch Blocks:** There is no logic to intercept errors or perform cleanup.
- **Outcome:** The execution status will change to `FAILED`, and the output will contain the error name and cause provided by the Lambda runtime.

### Potential Sandbox Exercises
If you are using this to learn Step Functions, consider implementing:
1.  **Retries:** Add a `Retry` block to `CreateMatches` to handle `Lambda.TooManyRequestsException`.
2.  **Fallback State:** Add a `Catch` block to transition to a `HandleError` Pass state if `CalculateRunRate` fails.
3.  **Validation:** Add a `Choice` state between the two tasks to verify that `CreateMatches` actually returned data.

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 20+
- AWS CLI

### 1. Spin up the infrastructure
```bash
docker compose up -d
```
This starts LocalStack (for Lambda/IAM) and Step Functions Local.

### 2. Install & Build
```bash
npm install
npm run build
```

### 3. Deploy & Execute
The `steps.sh` script automates the creation of Lambdas, the State Machine, and starts a test execution.
```bash
bash steps.sh
```

### 4. Verify
Check the execution status and see the NRR results:
```bash
# Get the execution ARN from the output of steps.sh
aws stepfunctions --endpoint-url http://localhost:8083 describe-execution --execution-arn <ARN>
```

---

## Development

- **Build:** `npm run build` (Uses esbuild to output `.mjs` files in `dist/`)
- **Test:** `npm run test` (Powered by Vitest)
- **Lint:** `npm run lint`

## Project Structure & Rationale

The repository is organized to separate business logic, infrastructure definitions, and the local development environment.

```text
.
├── src/
│   ├── handlers/             # Lambda entry points (Thin Wrappers)
│   │   ├── createMatchesHandler.ts
│   │   └── calculateRunRateHandler.ts
│   ├── libs/                 # Core Business Logic (Framework Agnostic)
│   │   ├── matches.ts        # Match generation logic
│   │   └── nrr.ts            # NRR calculation logic
│   └── types.ts              # Shared domain models (Type Safety)
├── docs/                     # Detailed project history & change logs
├── dist/                     # Compiled, bundled code (Generated)
├── build.js                  # esbuild configuration (Build Logic)
├── docker-compose.yml        # Local infrastructure (LocalStack + SF Local)
├── state-machine.json        # Workflow definition (ASL)
├── template.yaml             # AWS SAM template (Infrastructure-as-Code)
├── steps.sh                  # Local deployment automation (DevX)
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

### Key Rationale:
- **`src/handlers` vs `src/libs`**: We follow a clean architecture by separating the "Entry Point" (Lambda) from the "Business Logic" (Libs). This makes the core logic framework-agnostic and easier to test without AWS-specific boilerplate.
- **`src/types.ts`**: By centralizing types, we ensure that the output of `CreateMatches` and the input of `CalculateRunRate` are always in sync at compile time, preventing runtime errors in the state machine.
- **`build.js` vs Webpack**: We use a custom `build.js` with **esbuild** because it is significantly faster and easier to debug than complex Webpack configurations for Node-based Lambdas.
- **`state-machine.json`**: This is kept as a separate JSON file (rather than embedded in `template.yaml`) to make it easier to lint, format, and share with other tools like the AWS Step Functions VS Code extension.
- **`steps.sh`**: This acts as a "Local CI" script. It bridges the gap between raw code and a running AWS simulation, making the "sandbox" usable with a single command.
