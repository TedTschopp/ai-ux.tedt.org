# AI-UX approval controls

UX176, UX508 and UX555 share a controlled review region. Use the controller alone with an existing design system. Import the web components where a view, a visible change summary or a focus indicator is missing.

## Try it

Serve this folder on loopback with `python3 -m http.server 8675 --bind 127.0.0.1`. Open [the starter](http://127.0.0.1:8675/example.html). This folder needs no package manager or external service. ES module imports need a local server for this source example. The bundled catalog and compiled host apps also open from local files.

## Contract

- **approval.js** exports `createApproval(draft, {hold:true})`. A draft contains the strings id, recipient, address, subject, body and optional attachment. Use a new id for a different draft or attachment version. Keep the controller alive in the parent app when replacing the UI. An unchanged snapshot is a no-op.
- **ux-approval-gate** accepts a non-null `model` property with the controller's immutable state. It emits the bubbling, composed `ux-choice` event with an action and revision. Pass its detail to `controller.decide`. Render again when that method returns true. Escape is Decline. Set the optional `returnFocus` element to a connected trigger. Otherwise completion focuses the status when the decision came from a focused button.
- **ux-plan-change** accepts `model = {previous, draft}` to show material differences. The gate already includes this control. Values render as plain text.
- **ux-focus-group** wraps directly slotted native controls. Keep the source order meaningful. It preserves Tab and Shift+Tab, draws a separated outline and scrolls focused items into view. Use generous overflow space around the group. Adjust `--ux-scroll-margin` if the app has a sticky header.

Call `replace(updatedDraft)` on every material edit, including host changes while hidden. A fresh decision is required even if the recipient changes back. Use `suspend()` before dismissing a pending panel. Reopening a terminal view must read the saved state. `reset()` starts a new simulation from the initial values. A successful decision creates one in-memory receipt. The optional `hold:false` mode records the decision immediately.

**Production boundary.** This is UI logic. Before any real action, enforce authorization against the correct user and the exact server-side revision and require a once-only operation key at the write boundary. Recheck all material fields, including attachments, destination and scope. Keep a persisted receipt for retries. Do not treat a browser event as permission to send.

## Adapt appearance

The CSS custom properties `--ux-ink`, `--ux-surface`, `--ux-action`, `--ux-action-ink`, `--ux-muted`, `--ux-focus`, `--ux-border`, `--ux-outline`, `--ux-radius` and `--ux-control-radius` accept the host's design tokens. Parts include draft, actions, primary and secondary. Test focus in both themes, zoomed layouts and forced colors.

The starter uses a fictional outbox. The separate example apps include deliberately defective comparison behavior. Keep that teaching code outside a production component library.
