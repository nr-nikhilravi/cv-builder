#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const { generate } = require('./template');

const args = process.argv.slice(2);
const inputFile = args[0] || path.join(__dirname, '..', 'examples', 'sample-cv.json');
const outputDir = args[1] || path.join(__dirname, '..', 'output');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
  CV Builder — Generate a premium CV website from JSON data

  Usage:  node src/cli.js [input.json] [output-dir]

  Examples:
    node src/cli.js                           # uses examples/sample-cv.json
    node src/cli.js my-cv.json                # custom input
    node src/cli.js my-cv.json ./dist         # custom input + output dir

  The input JSON schema is documented in examples/sample-cv.json
  `);
  process.exit(0);
}

// Read inputs
console.log(`\n  CV Builder v1.0.0`);
console.log(`  ─────────────────`);

if (!fs.existsSync(inputFile)) {
  console.error(`  ✗ Input file not found: ${inputFile}`);
  process.exit(1);
}

console.log(`  ▸ Reading: ${path.basename(inputFile)}`);
const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

// Read CSS and JS
const cssFile = path.join(__dirname, 'styles.css');
const jsFile = path.join(__dirname, 'scripts.js');
const css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : '';
const js = fs.existsSync(jsFile) ? fs.readFileSync(jsFile, 'utf8') : '';

console.log(`  ▸ Generating HTML for: ${data.name || 'Unknown'}`);
const html = generate(data, css, js);

// Write output
fs.mkdirSync(outputDir, { recursive: true });
const outFile = path.join(outputDir, 'index.html');
fs.writeFileSync(outFile, html, 'utf8');

console.log(`  ✓ Output: ${outFile}`);
console.log(`  ✓ Size: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB\n`);
