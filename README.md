[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![CI](https://github.com/Redouane-E/khayal/actions/workflows/ci.yml/badge.svg)](https://github.com/Redouane-E/khayal/actions/workflows/ci.yml)

# khayal

AI-powered programmatic video engine. Turn a text prompt into a polished motion graphics video — no timeline editors, no diffusion blur, just clean code-driven visuals.

```
npx khayal generate "explain how React hooks work" → MP4
```

## What is this?

khayal bridges **LLMs → structured JSON → Remotion → pixel-perfect video**. You describe what you want in plain English, AI handles the creative decisions (scene layout, pacing, transitions, color), and Remotion renders it frame-by-frame.

This is **not** blurry AI-generated video. It's motion graphics where every frame is deterministic and every element is controllable.

## How it works

```
┌─────────────┐     ┌──────────────┐     ┌───────────────┐     ┌─────────┐
│  Text Prompt │ ──▶ │  Claude/GPT  │ ──▶ │  VideoProject │ ──▶ │   MP4   │
│  "explain    │     │  (AI SDK v6) │     │  (Zod JSON)   │     │  video  │
│   React..."  │     │              │     │               │     │         │
└─────────────┘     └──────────────┘     └───────────────┘     └─────────┘
                         ▲                      │
                         │                      ▼
                    System prompt          7 scene types
                    + few-shot             + animations
                    examples               + transitions
                                           + themes
```

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) (v1.0+)
- An API key: `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`

### Install & Build

```bash
git clone https://github.com/Redouane-E/khayal.git
cd khayal
bun install
bun run build
```

### Generate a video

```bash
# Set your API key
export ANTHROPIC_API_KEY=sk-ant-...

# Generate JSON + render to MP4
bun packages/cli/src/index.ts generate "explain how React hooks work"

# Generate JSON only (no rendering)
bun packages/cli/src/index.ts generate "5 TypeScript tips" --json-only

# Render an existing project.json to MP4
bun packages/cli/src/index.ts render output/project.json -o khayal.mp4
```

## CLI Reference

### `generate <prompt>`

Generate a video project from a text prompt.

| Flag | Description | Default |
|------|-------------|---------|
| `-o, --output <path>` | Output directory | `./output` |
| `--json-only` | Only generate JSON, skip rendering | `false` |
| `--portrait` | 9:16 format (1080×1920) | — |
| `--square` | 1:1 format (1080×1080) | — |
| `--theme <preset>` | `dark` or `light` | `dark` |
| `--model <id>` | `claude-sonnet`, `claude-opus`, `gpt-4o` | `claude-sonnet` |
| `--verbose` | Show detailed progress | `false` |

### `render <input>`

Render a `project.json` file to MP4.

| Flag | Description | Default |
|------|-------------|---------|
| `-o, --output <path>` | Output file path | `./output/video.mp4` |
| `--verbose` | Show detailed progress | `false` |

## Scene Types

The AI composes videos from 7 scene types:

| Type | Description | Use case |
|------|-------------|----------|
| `title` | Title + subtitle with large typography | Intros, section headers |
| `text` | Heading + body paragraph | Explanations, key points |
| `code` | Syntax-highlighted code block | Tutorials, code walkthroughs |
| `image` | Image with optional caption | Visual references |
| `list` | Bulleted/numbered items with icons | Tips, steps, features |
| `quote` | Styled quotation with attribution | Testimonials, citations |
| `comparison` | Side-by-side columns | vs comparisons, pros/cons |

Each scene supports:
- **Entrance/exit animations**: fade, slide (up/down/left/right), scale
- **Transitions**: fade, slide, wipe
- **Custom backgrounds**: solid color, gradient, image
- **Configurable duration**: 500ms – 30s per scene

## Architecture

```
khayal/
├── packages/
│   ├── core/              # @khayal/core — schemas + LLM integration
│   │   ├── src/schema/    # Zod schemas (7 scene types, discriminated unions)
│   │   └── src/llm/       # AI SDK v6, system prompt, few-shot examples
│   ├── templates/         # @khayal/templates — Remotion components + renderer
│   │   ├── src/remotion/  # React components for each scene type
│   │   └── src/render.ts  # bundle → compose → renderMedia pipeline
│   ├── cli/               # khayal CLI — Commander.js
│   │   └── src/commands/  # generate + render commands
│   └── web/               # @khayal/web — Next.js web app (closed-source)
│       └── src/app/       # Real-time preview, project editor, scene management
├── examples/              # Curated project.json examples
├── turbo.json             # Turborepo task config
└── package.json           # Bun workspaces
```

## The VideoProject Schema

The AI generates a `VideoProject` JSON that strictly validates against Zod schemas:

```jsonc
{
  "version": "1.0",
  "title": "How React Hooks Work",
  "format": { "width": 1920, "height": 1080, "fps": 30 },
  "theme": {
    "preset": "dark",
    "primaryColor": "#61dafb",
    "fontFamily": "Inter"
  },
  "scenes": [
    {
      "id": "scene-1",
      "type": "title",
      "title": "React Hooks",
      "subtitle": "A Modern Approach to State Management",
      "durationMs": 4000,
      "animation": { "entrance": "scale-in" },
      "transition": { "type": "fade", "durationMs": 500 }
    },
    {
      "id": "scene-2",
      "type": "code",
      "code": "const [count, setCount] = useState(0);",
      "language": "typescript",
      "highlightLines": [1],
      "durationMs": 6000
    }
    // ... more scenes
  ]
}
```

You can hand-edit the JSON and re-render — full control over the output.

## Web App

The web app provides a real-time preview and editing interface for video projects.

```bash
# Start the dev server
bun run --filter @khayal/web dev
# → http://localhost:3000
```

Features: scene list with drag-to-reorder, CSS-based real-time preview, JSON editor, theme switching, and project import/export.

> **Note:** `packages/web/` is closed-source (UNLICENSED). It is included in the monorepo for development convenience but will move to a separate private repository.

## Tech Stack

- **Bun** — runtime + package manager
- **Turborepo** — monorepo build orchestration
- **Zod** — schema validation with `.describe()` annotations for LLM
- **Vercel AI SDK v6** — unified LLM interface (Claude, GPT)
- **Remotion v4** — React-based programmatic video rendering
- **TypeScript** — strict mode, ES modules throughout
- **Commander.js** — CLI framework

## Roadmap

- [x] Zod schemas (7 scene types with animations/transitions)
- [x] LLM integration (Claude + GPT via AI SDK)
- [x] CLI generate command (prompt → JSON)
- [x] Remotion templates (7 scene components)
- [x] Rendering pipeline (JSON → MP4)
- [x] CLI render command
- [ ] Audio/voiceover integration
- [ ] Tool calling (image search, color palettes, font suggestions)
- [x] Web app with real-time preview
- [ ] Cloud rendering API

## Development

```bash
# Install dependencies
bun install

# Build all packages
bun run build

# Run tests (45 tests)
bun run test

# Type check
bun run typecheck

# Dev mode (watch)
bun run dev
```

## License

MIT — see [LICENSE](./LICENSE)
