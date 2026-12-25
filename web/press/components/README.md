# Delegate work

Use `example.html` for a proofreader example outside the print desk. Serve this directory over loopback. Import `./controls.js` once to register the elements. The pure functions in `./state.js` are also available without the custom elements.

| Pattern | Element | Decision helpers |
| --- | --- | --- |
| UX158 Actions | `ux-action-catalog` | discover |
| UX159 Inputs | `ux-action-inputs` | readyToQuote |
| UX160 Receipt | `ux-delegation-receipt` | delegated |
| UX161 Directory | `ux-agent-directory` | specialists |
| UX162 Marketplace | `ux-agent-market` | canInstall |
| UX163 Builder | `ux-agent-builder` | canTry |
| UX164 Owner | `ux-task-owner` | owner |
| UX165 Modes | `ux-delegation-mode` | allows |
| UX167 Levels | `ux-autonomy-level` | graduate |
| UX168 Supervise | `ux-supervised-run` | monitored |
| UX169 Unattended | `ux-unattended-run` | unattended |
| UX170 Status | `ux-autonomy-status` | activeMode |
| UX179 Standing | `ux-standing-scope` | standing |
| UX180 Tool access | `ux-tool-scope` | scope, permitted |
| UX181 Settings | `ux-agent-grants` | effective |
| UX182 Rules | `ux-policy-preview` | withinPolicy |
| UX185 Queue | `ux-decision-queue` | decide |
| UX186 Second device | `ux-device-review` | respond |
| UX193 Steering | `ux-steering-choice` | steer |
| UX489 Stop | `ux-emergency-stop` | stop |
| UX507 Expiry | `ux-authority-expiry` | renew |

## Connect your application

1. Call `createPress("UX180")` for each instance. Assign `element.model = flow.present(context, {title, detail, actions: [{key, label}]})`. Give each view a meaningful heading and each enabled action a unique key. A `cancel` action handles Escape. Set `focus: true` for keyboard focus after a user action.
2. Listen for `ux-press`. Pass `event.detail` to `flow.accept`. A stale, duplicate, disabled or mismatched response returns null. Consume a valid decision once and present the next model. Call `flow.suspend()` on navigation away.
3. Resolve each target against an authoritative record. A client event only represents a user choice. Enforce access, approval, expiry and single use in the service. Compare queued commands with the current owner, policy and job before dispatch.
4. Keep your existing buttons, typography and tokens where available. The elements inherit the font and expose `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-focus`, `--ux-control-radius` and `--ux-radius` among other CSS variables. Check contrast after theming.

For a tool request, create snapshots with `scope(job, tool, ids)` and compare them with `permitted(grant, request)`. This only compares target membership. Independently check the current user, job revision and deadline. Missing or conflicting state needs review. Never grant new access from a UI event alone.
