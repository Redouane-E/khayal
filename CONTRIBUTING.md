# Contributing to khayal

Thanks for your interest in contributing! This guide will help you get set up and productive.

## Prerequisites

- [Bun](https://bun.sh) v1.0+
- [Node.js](https://nodejs.org) v18+ (required by Remotion)
- An API key for testing LLM features: `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`

## Setup

```bash
git clone https://github.com/Redouane-E/khayal.git
cd khayal
bun install
bun run build
bun run test
```

Copy `.env.example` to `.env` and add your API key:

```bash
cp .env.example .env
```

## Project Structure

```
khayal/
├── packages/
│   ├── core/              # @khayal/core — Zod schemas + LLM integration
│   │   ├── src/schema/    # Scene types, animations, themes (Zod + .describe())
│   │   └── src/llm/       # AI SDK v6, system prompt, few-shot examples
│   ├── templates/         # @khayal/templates — Remotion components + renderer
│   │   ├── src/remotion/  # React components for each scene type
│   │   └── src/render.ts  # bundle → compose → renderMedia pipeline
│   ├── cli/               # khayal CLI — Commander.js
│   │   └── src/commands/  # generate + render commands
│   └── web/               # @khayal/web — Next.js web app (private/closed-source)
├── examples/              # Curated project.json examples
├── turbo.json             # Turborepo task config
└── package.json           # Bun workspaces
```

**Note:** `packages/web/` is private and closed-source. It will move to a separate repository. OSS contributions should focus on `core`, `templates`, and `cli`.

## How to Add a New Scene Type

Adding a scene type touches three packages. Here's the workflow:

### 1. Define the schema in `core`

Create the Zod schema in `packages/core/src/schema/scene.ts`:

```typescript
const MyNewSceneSchema = z.object({
  type: z.literal("my-new-type"),
  // Add fields with .describe() annotations for LLM guidance
  title: z.string().describe("Main heading for the scene"),
  items: z.array(z.string()).describe("List of items to display"),
  durationMs: DurationSchema,
  animation: AnimationSchema.optional(),
  transition: TransitionSchema.optional(),
});
```

Add it to the `SceneSchema` discriminated union in the same file.

Export any new types from `packages/core/src/schema/index.ts`.

### 2. Create the Remotion component in `templates`

Add `packages/templates/src/remotion/components/scenes/MyNewScene.tsx`:

```tsx
import { AbsoluteFill } from "remotion";
import type { MyNewScene } from "@khayal/core/schema";

export const MyNewSceneComponent: React.FC<{ scene: MyNewScene }> = ({ scene }) => {
  return (
    <AbsoluteFill>
      {/* Render your scene */}
    </AbsoluteFill>
  );
};
```

Register it in the scene router in `VideoComposition.tsx`.

### 3. Add a CSS preview in `web` (optional)

If contributing to the web app, add a preview component at `packages/web/src/components/preview/scenes/`.

### 4. Update tests and examples

- Add schema validation tests in `packages/core/src/schema/__tests__/`
- Update the system prompt's few-shot examples if relevant
- Add an example `project.json` using the new scene type

## Development Workflow

```bash
# Build all packages (respects Turborepo dependency graph)
bun run build

# Watch mode
bun run dev

# Run tests
bun run test

# Type check
bun run typecheck
```

## Code Conventions

- **TypeScript strict mode** — no `any`, no implicit returns
- **ES modules** — `import`/`export` only, no CommonJS
- **Zod schemas** — all data structures validated at boundaries; use `.describe()` for LLM-facing fields
- **Formatting** — consistent indentation (2 spaces), no semicolons in imports
- **Naming** — PascalCase for components/types, camelCase for functions/variables

## Pull Request Process

1. Fork the repo and create a feature branch from `main`
2. Make your changes — keep PRs focused on a single concern
3. Ensure all checks pass: `bun run build && bun run typecheck && bun run test`
4. Write a clear PR description explaining **what** and **why**
5. Link any related issues

## Reporting Issues

Use [GitHub Issues](https://github.com/Redouane-E/khayal/issues) with the provided templates:

- **Bug reports** — include reproduction steps, expected vs actual behavior
- **Feature requests** — describe the use case and proposed solution

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
