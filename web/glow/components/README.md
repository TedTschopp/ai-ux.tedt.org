# Visual feedback controls

Prefer an existing design system. Import helpers from `state.js` where the product already has semantic components. Import `controls.js` as a browser module to register the nine custom elements. Serve `example.html` from a local HTTP server for a working host with a draft and a guarded Apply action. The files use browser APIs and contain no framework, tracking or storage dependencies.

## Host contract

Use `createGlow(pattern).present(context, view)` to produce a frozen model. Assign it to the matching element’s `model` property. Use a stable, nonempty context string, a title and an array of actions with unique keys and labels. Details, record, visual, metrics, focus and escape are optional. A record supplies id, name and area. An action can include disabled and pressed. Escape defaults to the cancel action when present.

Listen for the bubbling, composed `ux-glow` event. Validate preview input separately. For an action, pass `event.detail` to the same session’s `accept` method. A valid action consumes its current revision. Ignore null returns. Call `suspend` when closing. These UI checks reject stale actions. Verify authorization and stored revisions independently in your application. Only the host can commit a preference. Use one session per active component.

Add an optional decorative SVG as a light DOM child with `slot="scene"` and `aria-hidden="true"`. Keep private records out of the image. Supply strings and plain data. Use the following fields inside `visual`. Initial shows a resting state and checking enables the requested demonstration. Decorative motion responds to system preferences.

| Pattern and element | Input and behavior |
| --- | --- |
| UX474 `ux-ambient-layer` | ref, hour, play, reduced, hidden. Request playback only after user intent. Pause, page visibility and reduced motion take precedence. |
| UX475 `ux-view-shift` | page, stop, instant. One page at a time. Check remote responses with currentView using id, revision and view. |
| UX476 `ux-accent-heading` | word, hour, accent. A short title with a solid fallback and a separate time. |
| UX477 `ux-value-change` | from, value, delta, label, initial, checking. Use nextCount with the record ID, revision and nonnegative integer count. Supply the confirmed amount once in the status detail. |
| UX478 `ux-phrase-reveal` | words, instant, checking. Render a complete string. Long messages, reduced motion and instant mode skip the visual sequence. |
| UX479 `ux-tilt-preview` | ref, stop, note, touch, rest. A stationary button reveals the note. The pointer effect is decorative. |
| UX516 `ux-floating-tools` | day, opacity. Two local scene buttons share a contrasting backing. Actual product controls remain the host’s responsibility. |
| UX538 `ux-scroll-edge` | items, down. Use a string array for the scrollable schedule. Its heading remains separate from the focusable rows. |
| UX539 `ux-surface-opacity` | ref, area, opacity, solid, adjust. The allowed range is 80 to 100. Input sends a preview event with context, version and opacity. Confirm an explicit action against canApply before saving. |

## Adapt and verify

Set `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-action`, `--ux-on-action`, `--ux-focus`, `--ux-radius`, `--ux-control-radius`, `--ux-plaque`, `--ux-plaque-ink`, `--ux-view-duration` and `--ux-backdrop` as needed. The gradient and floating controls use bounded palettes. Verify any custom colors on your real background and both themes.

Test a fast return, a late count, a replacement message, keyboard-only disclosure, no blur, a short list and a canceled draft. Try print, system colors, increased text size, reduced motion and reduced transparency. Verify actual announcements with assistive technology. Keep uncertain changes as proposals until the owner approves them.
