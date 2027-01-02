# Third-party components and adapted guidance

The report theme, generators and integration guidance are maintained in this skill. Bundled libraries retain their original licenses and are not claimed as original skills.

1. Pakco HTML presentation assets: https://github.com/pakco77/pakco-html, MIT, copyright 2026 lewis. Only the deck foundation, playback runtime, 27 CSS animations and 20 Canvas FX modules are adapted from upstream; webpage mode, style picker, social cards and the 36 upstream themes are excluded. Joyally Design maintains its own presentation source model, layouts, scenario starters, six theme mappings, gallery and PNG/PDF export. The bundled license is `assets/presentation/LICENSE`. Reports use independent Joyally CSS and do not bundle these assets.

Private product artwork, deployment adapters and historical installation or acceptance evidence are not distributed.

Reference photographs under `assets/references/` retain their original authors' rights and licenses; each location's README records sources and use conditions. The [Qingshan Lake album](assets/references/qingshan-lake/README.md) contains 32 photographs, including 3 from Wikimedia Commons, 10 from Unsplash and 19 from iNaturalist. The iNaturalist photographs are available for noncommercial use under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). All photographs are excluded from Joyally Design's PolyForm license. See the album credits for the individual authors, sources and license terms.

## Theme creation

[Theme creation](references/theme-creation.md) incorporates the [original guide](https://github.com/youngjunning/joyally-skills/blob/v6.1.1/skills/design/joyally-theme/SKILL.md) from Joyally Skills. The guide retains its [MIT license and copyright notice](legal/theme-creation/LICENSE).

## Official design skills

The [lock file](upstream.lock.json) records exact source revisions and path mappings. These snapshots retain their upstream licenses and are excluded from Joyally Design's PolyForm terms.

- [shadcn/ui](https://github.com/shadcn-ui/ui), copyright (c) 2023 shadcn, [MIT](vendor/shadcn/LICENSE.md).
- [Magic UI](https://github.com/magicuidesign/magicui), copyright (c) Magic UI, [MIT](vendor/magic-ui/LICENSE.md).
- [Motion AI Kit](https://github.com/motiondivision/ai-kit), Motion / Matt Perry. The Motion entry point, public animation guidance and [plugin metadata](vendor/motion/plugin.json) are included. The MIT notice for this distribution follows.

Copyright (c) Motion / Matt Perry

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Typeface specimens

The typography page uses original sample copy rendered as PNG images with Alimama FangYuanTi VF, HarmonyOS Sans SC Bold, Source Han Sans SC Bold 2.005R, MiSans Variable at weight 600, and Tsanger JinKai 02 W05. Each entry links to the publisher's font and licensing information in `website/content/joyally-design/fonts.json`. The font software retains its original publisher terms.

The Qingshan Lake landing page example uses Alibaba PuHuiTi and Tsanger JinKai 02 W05 fonts installed on the device.

## OpenMono

The default code, terminal and presentation monospace family is OpenMono 1.002
by Anomaly. The bundled web fonts and specimen use the `OpenMono-1.002` release
from [anomalyco/openmono](https://github.com/anomalyco/openmono/releases/tag/v1.002)
under the [SIL Open Font License 1.1](https://github.com/anomalyco/openmono/blob/v1.002/OFL.txt).
The family name is `OpenMono`; Chinese characters continue through the system
fallback stack.

## Design quality guidance

`references/design-quality.md` includes adapted guidance under Apache-2.0. The pinned source commit and adaptation details are recorded in `legal/quality-guidance/UPSTREAM.json`; the required upstream license and notice remain in `legal/quality-guidance/LICENSE` and `legal/quality-guidance/NOTICE.md`.

Modified for Joyally Design: condensed and translated the review, audit, refinement and task-selection methods; made aesthetic rules conditional on the product and platform; replaced CLI, hooks, detector, snapshot storage and agent orchestration requirements with Joyally's existing validation workflow. The upstream notice is preserved as required by its license; its iOS and Android derivative reference files are not included.

## Hallmark

The tier names, selected default-pattern checks and before/kept preservation concept in `references/quality-gates.md` were inspired by Hallmark, https://github.com/nutlope/hallmark, MIT, copyright 2026 Hallmark contributors. Joyally Design independently implements the browser rules, explainable exception format and DOM contract comparison; it does not bundle Hallmark themes or page assets. The pinned source commit and scope are recorded in `legal/hallmark/UPSTREAM.json`, with the upstream license and adaptation notice alongside it.

## External design-method research

`references/grid-systems.md` studies Josef Müller-Brockmann's *Grid Systems in Graphic Design* (Niggli, 1981). The [publisher's listing](https://niggli.ch/en/products/rastersysteme-fur-die-visuelle-gestaltung) and [bibliographic contents](https://d-nb.info/810953986/04) establish the source and scope. The Joyally guide contains original instructions, calculations and examples; it does not include the book's text, translation, illustrations, photographs or page designs. All rights in the book remain with their respective holders.

`references/external-design-projects.md` synthesizes bounded workflow ideas from Taste Skill (Leon Lin, MIT), Impeccable (Paul Bakaus and contributors, Apache-2.0), shadcn/ui (shadcn, MIT), UI UX Pro Max (Next Level Builder, MIT), and Awesome DESIGN.md (VoltAgent, MIT). The exact repositories, commits, adopted mechanisms and non-adoption boundaries are listed in that reference. No upstream code, components, visual assets, brand identities or long-form instruction text are bundled by this synthesis; Impeccable-derived guidance already distributed by Joyally Design remains covered by `legal/quality-guidance/`.

`references/anti-ai-taste.md` also studies the four-pass UI refinement sequence in [chris-skills / de-ai-ui](https://github.com/tinydesign-wq/chris-skills/tree/16a248fb9cab6c9ebb033fe638c5f867304c4d50) by 吴哲轩 Chris, MIT. Joyally Design uses original, task-conditional guidance; no upstream code, assets or long-form text are included.
