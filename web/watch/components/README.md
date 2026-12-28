# Background tasks

Host-controlled web components for 12 patterns. Use the state functions alone with an existing design system, or add the missing controls individually. The local example runs without a network service. Serve this folder with `python3 -m http.server 8658 --bind 127.0.0.1` and open `http://127.0.0.1:8658/example.html`.

| ID | Pattern | Element | When to use it |
| --- | --- | --- | --- |
| UX205 | Research activity feed | `<ux-research-trail>` | Use a research feed for work that is still collecting sources. |
| UX206 | Watch and replay an agent | `<ux-action-replay>` | Offer replay when people need to inspect earlier actions without disturbing live execution. |
| UX207 | Activity history | `<ux-event-history>` | Use an activity history for changes whose actor, order or outcome matters. |
| UX208 | Live background task list | `<ux-background-list>` | Keep background jobs discoverable beyond the page that started them. |
| UX209 | Agent inbox | `<ux-agent-inbox>` | Use a shared inbox for several agents when a person must distinguish requests from progress and completed work. |
| UX210 | Notify when complete | `<ux-completion-notice>` | Offer a completion alert for long work that can finish while the user is away. |
| UX211 | Catch-up summary | `<ux-return-summary>` | Use a catch-up summary after someone was away through several updates. |
| UX485 | Alert sensitivity controls | `<ux-alert-threshold>` | Use sensitivity controls when repeated observations can swamp a person’s attention. |
| UX212 | Schedule a task | `<ux-task-schedule>` | Use a recurring schedule for repeated work that can run without a person present. |
| UX213 | Run window | `<ux-execution-window>` | Restrict starts to the permitted window when timing matters. |
| UX214 | Capacity-aware scheduling | `<ux-capacity-plan>` | Compare total scheduled demand with a shared limit before committing a time. |
| UX486 | Location trigger | `<ux-location-trigger>` | Use a location trigger only when crossing a selected boundary is meaningful and authorized. |

## Integrate with your application

Load `controls.js` once as an ES module. Create one `createWatch(id)` per rendered instance. Set the element’s `model` to the result of `present(context, view)`. Give the context a stable identifier for the current record and scope. The view has a title, detail and an array of actions with unique keys and labels. Optional fields carry their own names, labels, limits and default values. Use `example.html` for a runnable host and the individual scenario in the separate example download for additional view properties.

Listen for the bubbling `ux-watch` event. Call `accept(event.detail)` before acting. A valid event consumes the current version once. The result carries the selected action, context, pattern and validated field values. A stale revision, disabled action or malformed value returns `null`. Present a new model after accepting an action, including a pending state for requests that take time. Call `suspend()` on close and present a fresh record on return. Escape invokes the Cancel action when offered.

Use `--ux-font`, `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-outline`, `--ux-focus`, `--ux-link`, `--ux-action`, `--ux-on-action`, `--ux-radius` and `--ux-subtle` to match local tokens. Check contrast and focus after mapping the colors. The host must enforce permissions, data minimization, service-side validation and replay protection.

Trace task IDs through background changes and retries. Test quiet hours, conflicting schedules and permission changes without notifying or locating anyone. Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.
