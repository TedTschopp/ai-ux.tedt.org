# AI-UX privacy controls

Serve the unpacked folder with `python3 -m http.server 8664 --bind 127.0.0.1`. Open [the starter](http://127.0.0.1:8664/example.html). There are no runtime packages. For existing design systems, begin with the controllers in `state.js`. Use views only for missing behavior.

## Explicit opt-in and a receipt

`createConsent({saved:null,complete:false})` separates a previously saved permission from a pending checkbox. Supply only a verified preference for this profile and purpose. Null means no recorded decision, false means declined and true means explicitly allowed. An unknown history in a real app should be investigated before updating it. A required step can finish without granting permission.

Bind `ux-sharing-choice.model` to `controller.state`. Pass `ux-privacy` event detail to `controller.decide` and update the view only if it accepts the command. Each event carries an action and revision. Only `choose` includes a checked boolean. Actions include `choose`, `save`, `edit` and `cancel`. Render `ux-consent-receipt` for the receipt phase. On a change of control, use `focusFirst()` so the keyboard remains in context. The receipt explains the saved decision. It never grants a permission. Replace UX283 with UX270. No implementation of implied consent is provided.

Use `restore({saved,complete})` after a profile change or a verified response, and `suspend()` when unmounting. Save preferences separately for each person and purpose. Check the revision again in your service and prevent duplicate writes. The demo has no persistence across page loads. Handle durable storage, authorization, failed writes, concurrent updates and policy changes in the host. On a failed save, do not report an opt-in or apply a new grant.

## Sensitive values

Create `createMask({readValue,ending})` and bind its state to `ux-masked-value.model`. The optional ending must be four safe digits. Omit it when even a hint is sensitive. The synchronous reader supplies an authorized string only on an accepted `show` command. Check permission in the host before accepting this command. If data is remote, fetch an authorized value separately and discard stale responses. Avoid retaining revealed snapshots or logging raw values.

`show`, `hide` and `copy` use the same event and revision contract. Send only `state.masked` to shared surfaces or copy destinations. The component requests a masked copy, and the host chooses the destination. The starter writes to an in-page area only. No operating system clipboard or network call is involved. The revealed text is visible in the private view while open. Hide it before sharing a screen. Escape and a hidden tab request concealment. On close, call `suspend()` before removing the element. On a profile change, call `restore(newSource)`. Browser masking cannot protect a secret delivered to an unauthorized client.

## Adaptation

Use the title, label, description and copy slots as shown in the implementation. Set `--ux-action`, `--ux-action-ink`, `--ux-surface`, `--ux-ink`, `--ux-subtle`, `--ux-focus`, `--ux-muted`, `--ux-outline`, `--ux-hover`, `--ux-border` and `--ux-radius` from your design system. Customize the body, choice, value, primary, secondary and actions parts as applicable. Check focus contrast, accessible text and narrow layouts in each supported theme.
