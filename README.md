# 📄 CV Builder

> Generate premium, responsive CV/portfolio websites from structured JSON data.  
> Zero dependencies. One command. Beautiful output.

![Node.js](https://img.shields.io/badge/Node.js-16%2B-green) ![License](https://img.shields.io/badge/License-MIT-blue) ![Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen)

## ✨ Features

- **Premium Design** — Glassmorphism, dark mode, animated counters, gold accent palette
- **Fully Responsive** — Mobile-first design that looks great on all devices
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Accessible** — WCAG compliant, keyboard navigation, screen reader support
- **Print Ready** — Built-in print stylesheet for PDF export
- **Zero Dependencies** — Pure Node.js, no npm install required
- **AI Agent Suite** — 9 Claude Code agents for parsing, writing, auditing, and refining

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/your-username/cv-builder.git
cd cv-builder

# Generate CV from sample data
node src/cli.js

# Open the generated website
open output/index.html    # macOS
start output/index.html   # Windows
```

## 📋 Usage

### 1. Create Your CV Data

Copy `examples/sample-cv.json` and fill in your details:

```bash
cp examples/sample-cv.json examples/my-cv.json
```

### 2. Generate Your Website

```bash
node src/cli.js examples/my-cv.json
```

### 3. Using Claude Code Agents (Optional)

If you have **Claude Code**, you can use the built-in agents:

```bash
# Parse a raw CV text file into JSON
@cv-parser "Parse my-resume.txt into the CV builder JSON format"

# Refine the generated content
@content-writer "Improve the professional summary"

# Audit the design
@design-auditor "Review the generated output"
```

## 📁 JSON Schema

```jsonc
{
  "name": "Your Name",
  "initials": "YN",
  "title": "Your Title",
  "subtitles": ["Role 2", "Role 3"],
  "tagline": "Your Tagline | Expertise Areas",
  "contact": {
    "email": "you@email.com",
    "phone": "+1 234 567 890",
    "linkedin": "linkedin.com/in/you",
    "linkedinUrl": "https://linkedin.com/in/you",
    "location": "City, Country"
  },
  "summary": "Your professional summary...",
  "impactMetrics": [
    { "value": 10, "suffix": "+", "label": "Years Experience", "icon": "clock" }
  ],
  "badges": ["Skill 1", "Skill 2"],
  "projects": [
    {
      "client": "Client Name",
      "title": "Project Title",
      "challenge": "The problem...",
      "approach": "How you solved it...",
      "outcome": "Measurable result",
      "fullWidth": false
    }
  ],
  "experience": [
    {
      "company": "Company",
      "period": "2020 – Present",
      "roles": [
        {
          "title": "Role Title",
          "subtitle": "Department",
          "location": "City",
          "period": "2020 – Present",
          "bullets": ["Achievement 1", "Achievement 2"]
        }
      ]
    }
  ],
  "competencies": [
    { "title": "Category", "icon": "document", "items": ["Skill 1", "Skill 2"] }
  ],
  "education": [
    { "degree": "MBA", "school": "University", "field": "Specialization", "period": "2020" }
  ],
  "certifications": ["Cert 1", "Cert 2"],
  "skills": {
    "highlighted": ["Core Skill 1", "Core Skill 2"],
    "regular": ["Other Skill 1", "Other Skill 2"]
  }
}
```

### Available Icons
`clock` · `briefcase` · `users` · `document` · `globe` · `search` · `chart` · `check` · `complete` · `layers` · `monitor` · `star`

## 🤖 Claude Code Agents

| Agent | Purpose |
|-------|---------|
| `cv-parser` | Convert raw CV text → structured JSON |
| `content-writer` | Draft & refine professional copy |
| `design-auditor` | Audit visual design quality |
| `code-reviewer` | Review HTML/CSS/JS quality |
| `seo-analyzer` | Audit SEO and meta tags |
| `accessibility-checker` | WCAG compliance checking |
| `responsive-tester` | Test responsive layouts |
| `performance-optimizer` | Optimize page load speed |
| `debugger` | Fix visual/functional bugs |

## 🏗️ Project Structure

```
cv-builder/
├── src/
│   ├── cli.js          # CLI entry point
│   ├── template.js     # HTML template engine
│   ├── styles.css      # Design system CSS
│   └── scripts.js      # Client-side JavaScript
├── examples/
│   └── sample-cv.json  # Example CV data
├── output/             # Generated output
├── .claude/agents/     # Claude Code agents
├── CLAUDE.md           # Claude Code instructions
├── package.json
├── LICENSE
└── README.md
```

## 📄 License

MIT — feel free to use this for your own CV!

## 🙏 Credits

Built by [Nikhil Ravi](https://www.linkedin.com/in/ravinikhil) — Contributions welcome!
