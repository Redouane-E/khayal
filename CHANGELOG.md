# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-02-28

Initial release of the khayal AI-powered video engine.

### Added

- **Core schemas** — 7 scene types (title, text, code, image, list, quote, comparison) with Zod validation and `.describe()` annotations for LLM guidance
- **Animation system** — entrance/exit animations (fade, slide, scale) with configurable easing and stagger
- **Transition system** — scene transitions (fade, slide, wipe) with configurable duration
- **Theme support** — dark/light presets with custom colors, fonts, and gradient backgrounds
- **LLM integration** — AI SDK v6 with Claude and GPT support, system prompt, and few-shot examples for structured video generation
- **Remotion templates** — React components for all 7 scene types with animated rendering
- **Rendering pipeline** — bundle, compose, and renderMedia pipeline producing MP4 output
- **CLI `generate` command** — prompt-to-video generation with format options (landscape/portrait/square), theme selection, and model choice
- **CLI `render` command** — render existing `project.json` files to MP4
- **Web app MVP** — Next.js app with real-time CSS preview, project editor, and scene management
- **45 tests** — schema validation, LLM integration, CLI commands, and rendering
- **Monorepo setup** — Bun workspaces + Turborepo with 4 packages (core, templates, cli, web)
