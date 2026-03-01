# Examples

Curated `project.json` examples demonstrating different video styles and use cases.

## Projects

| Example | Format | Style | Scenes |
|---------|--------|-------|--------|
| [react-hooks](./react-hooks/) | 1920x1080 (landscape) | Explainer / comparison | 10 scenes |
| [typescript-tips](./typescript-tips/) | 1080x1920 (portrait) | Tutorial / social clip | 12 scenes |
| [git-basics](./git-basics/) | 1920x1080 (landscape) | Educational walkthrough | 9 scenes |

## Rendering an Example

```bash
# From the repo root — build and link first if you haven't
bun install
bun run build
bun link

# Render to MP4
khayal render examples/react-hooks/project.json -o output/react-hooks.mp4
khayal render examples/git-basics/project.json -o output/git-basics.mp4
```

## Editing

Each `project.json` is a standard VideoProject schema file. You can:

1. Open it in any editor and tweak scenes, timing, colors, or text
2. Re-render with the CLI to see your changes
3. Use these as starting points for your own videos

See the [schema documentation](../README.md#the-videoproject-schema) for the full field reference.
