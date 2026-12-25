# Supervise agent work

Serve this directory locally and visit `example.html` for a working print queue. Import `./controls.js` once to register the elements. Pure functions in `./state.js` can also drive your existing design system.

| Pattern | Element | Decision helpers |
| --- | --- | --- |
| UX171 Plan | `ux-plan-preview` | plan, reviewPlan |
| UX172 Impact | `ux-impact-preview` | audience |
| UX173 Reversibility | `ux-reversibility` | reversal |
| UX174 Warning | `ux-action-notice` | hold, transition |
| UX175 Delay | `ux-delayed-action` | hold, transition |
| UX177 Escalation | `ux-review-threshold` | decision |
| UX183 Budget | `ux-action-budget` | budget, reserve |
| UX184 Hard limit | `ux-usage-limit` | reserve, extend |
| UX187 Receipt | `ux-action-receipt` | receipt |
| UX188 Undo | `ux-undo-change` | undoItem |
| UX189 Restore | `ux-restore-snapshot` | checkpoint, restore |
| UX190 Branch | `ux-fork-snapshot` | checkpoint, fork |
| UX191 Take over | `ux-manual-handoff` | worker, control, advance |
| UX192 Pause | `ux-pause-run` | worker, control, advance |

## Connect your application

1. Call `createStudio("UX171")` for each instance. Assign `element.model = flow.present(context, {title, detail, actions: [{key, label}]})`. Give each view a meaningful heading and each enabled action a unique key. A `cancel` action handles Escape. Set `focus: true` for keyboard focus after a user action.
2. Listen for `ux-studio`. Pass `event.detail` to `flow.accept`. A stale, duplicate, disabled or mismatched response returns null. Consume a valid decision once and present the next model. Call `flow.suspend()` on navigation away.
3. Bind the ordered targets, operation and revision to a server record. Compare them again at execution. Persist consumption, quotas and job state atomically. Use the service clock for deadlines. Obtain independent authorization for irreversible changes. The client alone cannot enforce these rules.
4. Keep your existing buttons, typography and tokens where available. The elements inherit the font and expose `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-focus`, `--ux-control-radius` and `--ux-radius` among other CSS variables. Check contrast after theming.

Treat an unknown audience, version conflict or missing result as a reason to pause and review. Inspect actual job logs and saved state in a test environment before declaring a defect repaired.
