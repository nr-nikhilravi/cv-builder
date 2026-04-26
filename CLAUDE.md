# CV Builder — Claude Code Instructions

## Project Overview
This is a Node.js CLI tool that generates premium, responsive CV/portfolio websites from structured JSON data. Zero external dependencies.

## Quick Commands
- `node src/cli.js` — Build using sample data
- `node src/cli.js examples/my-cv.json` — Build with custom data
- `node src/cli.js my-cv.json ./dist` — Custom input + output dir

## Architecture
```
src/cli.js        — CLI entry point, reads JSON + CSS + JS, calls generator
src/template.js   — HTML template engine (generate function)
src/styles.css    — Full CSS design system (extracted from production site)
src/scripts.js    — Client-side JS (theme toggle, counters, scroll effects)
examples/         — Sample CV data in JSON format
output/           — Generated HTML output
```

## Workflow for New CVs
1. User provides raw CV text (paste or file)
2. Use the `cv-parser` agent to convert to JSON schema
3. Run `node src/cli.js examples/my-cv.json` to generate HTML
4. Use other agents (design-auditor, content-writer, etc.) to refine

## JSON Schema
See `examples/sample-cv.json` for the complete schema. Key sections:
- `name`, `title`, `subtitles`, `tagline`, `contact`
- `summary`, `impactMetrics`, `badges`
- `projects`, `experience`, `methodology`
- `competencies`, `education`, `certifications`, `skills`

## Available Agents
- **cv-parser** — Convert raw CV text → structured JSON
- **content-writer** — Refine professional copy
- **design-auditor** — Audit visual design quality
- **code-reviewer** — Review generated HTML/CSS/JS
- **seo-analyzer** — Audit SEO and meta tags
- **accessibility-checker** — WCAG compliance audit
- **responsive-tester** — Test responsive layouts
- **debugger** — Fix visual/functional bugs
- **performance-optimizer** — Optimize load speed
