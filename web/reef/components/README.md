# Monitoring a run

Host-controlled web components for 14 patterns. Use the state functions alone with an existing design system, or add the missing controls individually. The local example runs without a network service. Serve this folder with `python3 -m http.server 8658 --bind 127.0.0.1` and open `http://127.0.0.1:8658/example.html`.

| ID | Pattern | Element | When to use it |
| --- | --- | --- | --- |
| UX194 | Start a run | `<ux-survey-start>` | Show the scope and offer one explicit start before a job begins. |
| UX195 | Live plan checklist | `<ux-live-checklist>` | Track checklist items by stable identity as work changes. |
| UX196 | Step progress | `<ux-step-tracker>` | Use an ordered tracker when the sequence matters. |
| UX197 | Real-time run workspace | `<ux-run-workspace>` | Keep the request, input revision, status and output together for a running task. |
| UX198 | Compact activity indicator | `<ux-activity-pill>` | Use a compact status when people need to work elsewhere. |
| UX199 | Wait state with elapsed time | `<ux-elapsed-wait>` | Show how long the current attempt has already taken. |
| UX200 | Loading skeleton | `<ux-loading-preview>` | Reserve the final layout for content arriving in parts. |
| UX201 | Indeterminate spinner | `<ux-indeterminate-activity>` | Use an indeterminate indicator when a useful fraction is unavailable. |
| UX202 | Time remaining estimate | `<ux-remaining-window>` | Offer a range when recent throughput can support a prediction. |
| UX525 | Determinate progress | `<ux-measured-progress>` | Show a measured fraction when a reliable total exists. |
| UX203 | Live tool activity | `<ux-tool-activity>` | Show a tool’s purpose, target and current attempt as it runs. |
| UX204 | Expandable tool log | `<ux-call-log>` | Use a compact row per tool attempt with optional, safe input and result details. |
| UX509 | Edit pending instructions | `<ux-pending-instructions>` | Keep queued instructions visible and editable until delivery. |
| UX510 | Partial blockage | `<ux-partial-blockage>` | Pause work that depends on an unresolved decision. |

## Integrate with your application

Load `controls.js` once as an ES module. Create one `createReef(id)` per rendered instance. Set the element’s `model` to the result of `present(context, view)`. Give the context a stable identifier for the current record and scope. The view has a title, detail and an array of actions with unique keys and labels. Optional fields carry their own names, labels, limits and default values. Use `example.html` for a runnable host and the individual scenario in the separate example download for additional view properties.

Listen for the bubbling `ux-reef` event. Call `accept(event.detail)` before acting. A valid event consumes the current version once. The result carries the selected action, context, pattern and validated field values. A stale revision, disabled action or malformed value returns `null`. Present a new model after accepting an action, including a pending state for requests that take time. Call `suspend()` on close and present a fresh record on return. Escape invokes the Cancel action when offered.

Use `--ux-font`, `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-outline`, `--ux-focus`, `--ux-link`, `--ux-action`, `--ux-on-action`, `--ux-radius` and `--ux-subtle` to match local tokens. Check contrast and focus after mapping the colors. The host must enforce permissions, data minimization, service-side validation and replay protection.

Check for duplicate starts, changing plans, missing evidence and premature completion. Use a fictional run and a simulated clock. The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.
