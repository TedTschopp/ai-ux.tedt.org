# Usage and limits

Host-controlled web components for 9 patterns. Use the state functions alone with an existing design system, or add the missing controls individually. The local example runs without a network service. Serve this folder with `python3 -m http.server 8658 --bind 127.0.0.1` and open `http://127.0.0.1:8658/example.html`.

| ID | Pattern | Element | When to use it |
| --- | --- | --- | --- |
| UX215 | Live usage meter | `<ux-credit-meter>` | Keep a live meter beside work that can consume a limited resource. |
| UX216 | Upfront cost estimate | `<ux-run-quote>` | Show a cost estimate before an expensive action. |
| UX217 | Itemized usage and cost | `<ux-usage-receipt>` | Break the cost of a request into named steps when people need to check a charge. |
| UX218 | Credit balance | `<ux-available-credits>` | Place spendable credits and the current action cost together. |
| UX219 | Rate-limit warning | `<ux-rate-window>` | Warn near a request limit and tell people when they can continue. |
| UX220 | Resource dashboard | `<ux-resource-trends>` | Use a resource dashboard to compare demand and output over consistent periods. |
| UX221 | Usage forecast | `<ux-resource-outlook>` | Forecast demand from comparable completed periods when someone can still adjust the plan. |
| UX222 | Cache indicator | `<ux-result-freshness>` | Label a saved result with its origin, age and scope. |
| UX223 | Performance tips | `<ux-quality-tradeoff>` | Offer a specific performance improvement when a comparable measurement supports it. |

## Integrate with your application

Load `controls.js` once as an ES module. Create one `createOrbit(id)` per rendered instance. Set the element’s `model` to the result of `present(context, view)`. Give the context a stable identifier for the current record and scope. The view has a title, detail and an array of actions with unique keys and labels. Optional fields carry their own names, labels, limits and default values. Use `example.html` for a runnable host and the individual scenario in the separate example download for additional view properties.

Listen for the bubbling `ux-orbit` event. Call `accept(event.detail)` before acting. A valid event consumes the current version once. The result carries the selected action, context, pattern and validated field values. A stale revision, disabled action or malformed value returns `null`. Present a new model after accepting an action, including a pending state for requests that take time. Call `suspend()` on close and present a fresh record on return. Escape invokes the Cancel action when offered.

Use `--ux-font`, `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-outline`, `--ux-focus`, `--ux-link`, `--ux-action`, `--ux-on-action`, `--ux-radius` and `--ux-subtle` to match local tokens. Check contrast and focus after mapping the colors. The host must enforce permissions, data minimization, service-side validation and replay protection.

Reconcile itemized credits, current balance, estimates and limits with local records. Test duplicate receipts, a competing reservation and outdated results before recommending a change. Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.
