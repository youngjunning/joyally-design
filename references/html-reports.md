# Joyally Design HTML reports

Use the bundled layouts, CSS tokens, and local assets to create portable HTML:

- Joyally's own natural scrolling report layout;
- layouts for complex report sections;
- render guidance for visual proof.

## Generated artifacts

`node scripts/design-engine.mjs report <output-dir>` creates a portable directory:

```text
<report>/
├── index.html
└── joyally-design/
    ├── LICENSE
    ├── report-base.css
    └── joyally-theme.css
```

The generated report uses Joyally's own CSS, natural scrolling, print styles, and system font fallbacks. Adapt an existing report in place when it already has a stronger schema or renderer.

`assets/report-demo.html` is a worked example with explicitly fictional ticket data. It shows how to replace the starter placeholders with a conclusion-led opening, measured comparisons, and evidence using only Joyally report styles.

The lake report uses an editorial hierarchy: a Song-style display title, a decisive conclusion surface, large measured values, crisp section rules, and quiet evidence tables. Keep the typographic contrast and section rhythm when adapting it; use the report's own content to choose which number or finding deserves emphasis. This is a Joyally report treatment, not a deck or a generic landing page.

## Authoring rules

- Before drafting or rewriting reader-facing report copy, use `joyally-writing`. Give it the audience, decision questions, verified findings, counts and denominators, source links, uncertainty, and required section order. It owns titles, conclusions, explanatory text, chart captions, table labels, and editorial acceptance. Joyally Design lays out the approved copy; layout changes that alter meaning return to the writing pass. A report remains an analysis artifact, not a long-form article: keep evidence tables and charts, cut repeated qualifications, and preserve unknowns beside the affected claim.
- Start from the Joyally Design report shell and its local layout primitives.
- Put the report's actual takeaway and its most important measured value in the first screen. Use a short metric strip only when each figure has a clear unit, comparison baseline, and source; use a simple visual comparison when it helps readers see a real change.
- Use semantic tokens in report content. Add a new Joyally Design token only when existing roles cannot express the meaning.
- Keep report-specific styles in `joyally-theme.css` or a scoped report-local stylesheet loaded after it.
- Preserve natural scrolling, headings, landmarks, anchors, evidence links, and print behavior.
- Keep external media or CDN availability separate from local report correctness. Provide a visible fallback for critical media.
- Render representative report regions and inspect desktop, narrow-screen, and print output. Static validation alone does not prove visual acceptance.

## Hosted solution reports

- Place the system relationship diagram near the start when it anchors the proposal. Use heading anchors for a collapsible table of contents. Keep the directory beside the report on wide screens and make it reachable while reading on narrow screens. Highlight the current section and keep the directory usable by keyboard.
- Publish approved static figures as separate CDN assets. Use the verified CDN URL for both the inline image and its full-size link. Use descriptive alt text and keep the original readable at full size. Reserve image data URIs for an explicitly self-contained offline artifact.
- Publish and verify the figures before updating the report. Keep the shared report URL stable for revisions and use versioned image URLs when figures change. Open the published report and verify both image rendering and the full-size links. Keep a static figure available when the interactive diagram cannot run.
