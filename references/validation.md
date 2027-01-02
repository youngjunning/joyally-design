# Validation

## Shared acceptance gate

For each relevant scenario, check the [layer decisions and evidence](ui-layers.md#10-设计验收层--acceptance). Run `node scripts/design-engine.mjs layers --check` when editing the catalog. This checks coverage only. Validate each affected flow in its target environment.

Do not claim completion from source inspection or a successful build alone.

1. Render the real app or page with representative content.
2. Check primary workflow, empty, loading, error, success, disabled, focused, pressed, and selected states.
3. Verify the smallest and largest supported window/viewport plus one intermediate state.
4. Test long text and localization expansion.
5. Test keyboard or hardware-key navigation where supported.
6. Inspect with VoiceOver, TalkBack, or browser accessibility tools as appropriate.
7. Enable Reduced Motion, Reduced Transparency or opaque fallback, Increased Contrast, and Differentiate Without Color/forced colors where available.
8. Check light and dark appearances when supported.
9. Verify every visible component state's foreground/background pair from computed or runtime colors, not only source hex values. Normal text must reach 4.5:1; large text, disabled labels, functional icons, and visible control boundaries must reach 3:1. A local background override must carry its matching foreground override in the same scope.
10. Inspect performance while atmosphere is idle, offscreen, and backgrounded.
11. For rounded interactive containers such as report disclosures, inspect all four corners in default, hover, keyboard focus, and expanded states. The fill must remain clipped inside one continuous border; use the bundled `report-disclosure` pattern for generated reports.
12. For every new or changed layout, complete the [post-implementation spacing acceptance](layout.md#实现后间距验收): inspect the real page and adjacent module boundaries at supported viewports, fix spacing at its owning container, and recheck the same content states. Keep viewport, state, findings, and screenshot references; source tokens and automated checks alone do not pass this gate.

## Landing pages

For a task that should start in the first viewport, add `data-joyally-journey` to the shared container. Mark the shortest meaningful claim, visible evidence and primary control with `data-joyally-step="claim"`, `"proof"` and `"action"` respectively. Mark the result itself, not a tall demo wrapper. Keep responsive alternatives inside the same container. Leave long editorial sequences unmarked.

Run `node scripts/shoot.mjs "$url" --out "$out" --size desktop,mobile --gates` on the initial page at scroll position zero. `journeyMissing` rejects absent or hidden steps and disabled actions. `journeyViewport` flags a step outside the viewport or a clipping ancestor, or an action whose center cannot be hit. An alternative for the same step can satisfy the check. These checks cover geometry and control availability. Compare [the same task before and after](web-landing-page.md#换主题时保留好用的布局), inspect contrast over the actual picture, navigate with the keyboard, and verify the destination or file after switching scenarios. Reducing motion must preserve the outcome.

For the live example, run `node website/scripts/check-studio-theme.mjs "$origin"` against the built site with Playwright and Chrome available. This tests three scenarios, resets, appearance controls and responsive layouts.

## Resource rows

For repeated files and multi-action lists, check [resource rows](resource-rows.md) in both the full page and a narrow container. Use `data-joyally-row` and `data-joyally-actions` for the optional geometry checks in `shoot.mjs --gates`. Compare real row heights, visible titles, action alignment and task completion before and after. A clean report cannot judge visual hierarchy.

## Button state contrast

When changing buttons, shared styles, themes or toolbar placement, check each affected action with the real component library loaded. Include secondary actions and fixed footers. A library can invert the hover background while a more specific rule keeps the resting text color. Set the surface and foreground together for each state. Check the actual label and SVG paint separately, including a positioned sibling icon that inherits a different `currentColor`.

Run this from the skill directory for Web UI. Use the actual target widths and repeat for each supported theme.

```sh
node scripts/shoot.mjs page.html --gates --size 390x720,1280x800 --out button-check
```

- Inspect `buttonStates` in each row of `report.json`. The probe uses Chrome CSS pseudo-states on visible `button`, `[role="button"]` and `a.btn` elements in the current viewport. It checks resting, hover, pressed and keyboard focus, or the rendered disabled state. It enables mouse hover even in narrow windows. It does not click, submit forms or trigger JavaScript event handlers.
- `buttonStateContrast` is a Floor failure. Fix the failing pair and rerun with the same content and viewport. Normal labels require 4.5:1. Large text, disabled labels and functional icons require 3:1. Include a regression where the resting pair passes and a library state fails.
- Treat `unmeasured` as pending. Check gradients, image backgrounds, overlays, complex icons and state transitions against rendered pixels. Bring hidden or offscreen actions into view and repeat. Exercise real pointer and keyboard input on a safe fixture for event-driven changes, loading, selection and disabled variants. For native UI, verify the same matrix with platform tools. Record the weakest pair, its state and any gaps.

## Style gate

- The screen expresses the product's own brand without relying on a literal scenic image.
- Primary action, navigation, and status are immediately legible.
- Light, translucent, gradient, and image-backed controls use a foreground proven against the rendered surface. White text on a light surface and dark text on a dark surface are incomplete states, including disabled and loading states.
- In Web pages, every new or changed interactive control uses the chosen component foundation and semantic tokens in its rendered default, hover, focus, disabled, and error states. Native HTML may provide semantics and behavior, but browser-default chrome is not a finished component. Verify the actual page visually and inspect computed styles; a class name or imported stylesheet alone is insufficient evidence.
- Where the browser or operating system still draws a control surface, such as a native select menu or file picker, check it in the target browser. If its appearance breaks the intended interface, use an accessible component that owns that surface and preserves keyboard, focus, and form behavior.
- For every changed select or menu, capture the **open** state in the target browser as well as the closed trigger. Check option styling, long names, selected and focused rows, scrolling, viewport edges, Escape and keyboard selection, then confirm the chosen value still reaches the form or filter. Styling a closed `<select>` does not style its operating-system popup. The JoyStack workbench project filter exposed this gap: its closed field matched the page while its open list kept native chrome.
- Atmospheric effects never sit between users and dense content.
- Color, imagery, and material choices follow the chosen brand and content.
- Decorative patterns serve hierarchy and meaning rather than filling empty space.
- Custom styling preserves the platform's semantics and input behavior.

## Theme consistency gate

Treat every supported theme and appearance as a runtime contract. Use the active theme's semantic roles for surface, text, border, focus, and feedback. Semantic variants may look different within a theme, but the same variant should keep its theme roles and state behavior in a toolbar, a composite trigger, and a portaled action.

- Keep theme styling attached to the shared component. A primitive such as Radix `asChild` may replace `data-slot` with its own interaction slot. Use the component's styles or a stable styling hook that survives composition. Check that tokens also reach controls mounted by a portal outside the workspace container.
- For Web controls, verify that the browser's default paint cannot leak through when a control is composed or moved into a portal. Check computed appearance, border, surface, text, and icon, then verify the visible result. Preserve a distinct keyboard focus indicator.
- On a representative route, switch between supported themes and light/dark modes. Exercise a closed and expanded trigger and a portaled dialog or drawer with close, secondary and primary actions. Cover resting, hover, pressed, keyboard focus and disabled where available. Check theme persistence after reload and repeat the affected flow in the target narrow viewport.
- A contrast pass does not establish theme consistency. A readable browser-default button still fails this gate. Fix missing styling in the shared component or token scope, then rerun the rendered flow. For a regression in a shared primitive, keep a browser check that would fail on the original rendering.

## Token gate

Run:

```bash
python3 scripts/validate-native-tokens.py
```

The script validates required roles, hex syntax, token references, and declared WCAG contrast pairs in `assets/joyally-native.tokens.json`.

## Handoff evidence

Report these states independently:

- design contract written;
- source implemented;
- static validation passed;
- build/test passed;
- real UI inspected;
- device/platform accessibility inspected;
- committed and pushed;
- deployed;
- production verified.
