# Context and personalization controls

Serve the folder over localhost and open `example.html`. Accept a change and inspect the unaffected lighting preference. Reload, choose Change revision and try to apply the same edit. The starter holds the change for review.

## Integration

Reuse your existing design system, components and services. Import named functions from `state.js` to drive existing controls. Where a control is missing, import `controls.js` and set its `model` property. Configure `--ux-ink`, `--ux-surface`, `--ux-action`, `--ux-on-action`, `--ux-focus`, `--ux-radius` and `--ux-border` with your theme values.

Call `createSky(pattern)` once per active control. Pass a nonempty context identifier and a view with a title and actions to `present`. Each action needs a distinct key and a label. Optional fields include detail, lines of name and status, metrics as label/value pairs and input with a label and initial value. Listen for `ux-sky` and pass `event.detail` to `accept`. Ignore null. A valid decision consumes that version. Present the next view or suspend the controller on close. Use `ux-draft` only for transient text updates.

| Pattern | Task | Element | Decision helper |
| --- | --- | --- | --- |
| UX089 | Private chat | `ux-temporary-chat` | `personalize` |
| UX090 | Memory scope | `ux-memory-boundary` | `recall` |
| UX091 | Edit memories | `ux-memory-editor` | `editMemory` |
| UX092 | Trace a memory | `ux-memory-trace` | `trace` |
| UX514 | Pause learning | `ux-learning-switch` | `learning` |
| UX080 | Choose sources | `ux-source-selection` | `readySources` |
| UX081 | Connect account | `ux-connection-scope` | `grant` |
| UX082 | Find a connector | `ux-connector-list` | `directory` |
| UX083 | Repair access | `ux-connection-repair` | `restore` |
| UX084 | Active context | `ux-context-inventory` | `inventory` |
| UX085 | Space meter | `ux-context-budget` | `budget` |
| UX086 | Summarize history | `ux-context-digest` | `compress` |
| UX087 | Hand off a plan | `ux-context-transfer` | `handoff` |
| UX088 | New thread | `ux-thread-choice` | `thread` |
| UX093 | Corrections | `ux-feedback-default` | `correct` |
| UX094 | Preference profile | `ux-profile-defaults` | `defaults` |
| UX095 | Assistant style | `ux-assistant-voice` | `style` |
| UX098 | Adapt the layout | `ux-adaptive-tools` | `layout` |
| UX096 | Project rules | `ux-project-directives` | `directives` |
| UX097 | Shared workspace | `ux-shared-sources` | `shared` |
| UX099 | Move preferences | `ux-context-export` | `portable` |
| UX488 | Club identity | `ux-brand-review` | `identity` |

The host owns data validation, permissions, retention, authentication, storage and user confirmation. Pass only authorized data to a view. Recheck the active user and record revision on the server before a real change. Treat missing evidence as a proposal. A projected permission or summary is only as trustworthy as its source. Supply approved summaries, stable identifiers and exact revision strings. For a local settings download, pass a sanitized `exportRequest` and a matching `review`. Only clock and units are eligible. Check the receiving product and reauthorize a changed destination. No service is contacted by the controls.
