# Design system workflow controls

Serve this folder on localhost. Open `example.html` to check a proposed library selection against its approval. Try an update to see the earlier approval rejected.

Keep your existing design system. Import individual pure projections from `state.js` and pass the results to your own views. To fill gaps, import `controls.js` once and bind the `model` property on the corresponding element. Use `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-border`, `--ux-focus` and `--ux-radius` for local styling.

`createBlueprint(pattern).present(context, view)` issues a new model. Supply an opaque context, a title and actions with unique keys and labels. Optional fields include detail, track, cards, lines, metrics, bars, progress, quote and stamps. Arrays of label/value pairs drive cards and metrics. Lines take name and status. Set pressed for toggles. The bubbling, composed `ux-blueprint` event carries pattern, context, version and action. Consume `event.detail` once through the same controller’s `accept`. Ignore null results. Call `suspend()` on close. Bind a fresh model after each change.

To show a design sample, supply `samples: [{caption: "Original", heading: "Bay Pier", button: "Save trip"}]`. These sample buttons illustrate the design. Use the keyboard-accessible actions beneath them to interact. For a flow, supply a `map` array of screen and incoming trigger pairs. The first trigger is empty.

Use trusted host records with nonempty string IDs. Resolve permissions, project membership, dependencies, measurements, exceptions and test results in the host. Check the current revision again before a write. Every helper returns a projection or recommendation. The caller retains control over edits, approvals, network activity and publication. The local review helper requires evidence about execution, data destinations and logging. It cannot establish those facts from a badge. Use real layout measurements in place of the example’s synthetic sizes.

| Pattern | Element | Helper | Check |
| --- | --- | --- | --- |
| UX490 | `ux-library-choice` | `libraryChoice` | Bind generation to a chosen library and an explicit revision. |
| UX491 | `ux-component-spec` | `componentSpec` | Keep appearance, accessible name, behavior and limits in one versioned component specification. |
| UX492 | `ux-prototype-scope` | `prototypeScope` | Give the generator an explicit list of approved controls, tokens and allowed operations. |
| UX551 | `ux-frame-fit` | `frameFit` | Mark placeholders inside a device frame and test them with varied content lengths. |
| UX553 | `ux-marker-target` | `markerTarget` | Connect each numbered note to a stable control ID and revision. |
| UX554 | `ux-journey-path` | `journeyPath` | Label each transition with its trigger and destination. |
| UX496 | `ux-branch-preview` | `branchPreview` | Keep a common baseline with separate named alternatives. |
| UX493 | `ux-drift-decision` | `driftDecision` | Match a deviation to the current design token and any scoped exception. |
| UX498 | `ux-editor-finding` | `editorFinding` | Surface a rule next to the affected control with a reason and an actionable fix. |
| UX497 | `ux-local-review` | `localReview` | Require evidence of on-device execution and local storage before processing private designs. |
| UX494 | `ux-change-request` | `changeRequest` | Gather examples under one tracked request. |
| UX495 | `ux-handoff-check` | `handoffCheck` | Carry component IDs, versions, intent and states into the handoff. |
