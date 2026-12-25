# Citation and evidence controls

Serve this folder with `python3 -m http.server 8659 --bind 127.0.0.1`. Open [the starter](http://127.0.0.1:8659/example.html). No packages or network services are required. Change the Friday claim to a daily claim and check how the previous review expires.

## Integrate with an app

1. Prefer your existing design system. Import `createEvidence` or `prepareEvidence` from `state.js` and use native links or buttons. Add only missing controls. Without a suitable control, import `controls.js` and use `<ux-inline-citations>` for UX230 or `<ux-evidence-quality>` for UX232.
2. Pass `{claims,sources}` to `createEvidence`. Set the element’s **model property** to `flow.state`. Listen for the bubbling `ux-evidence` event. Pass `event.detail` to `flow.dispatch` and render when the result is non-null. See `example.html` for both components. No source data is sent over the network.
3. Each event has an action (`open` or `dismiss`), claim `id` and `revision`. Keep the controller in your host. Call `flow.replace(data)` for any edit, reorder or source change and `flow.resume()` on remount. Both invalidate stale actions. Preserve the returned state. Scope asynchronous results to the request that created them. Never reuse a controller across users.
4. Each claim needs a unique `id`, `claim` text and `sourceId`. Each source needs a stable `id`, immutable `version`, `title`, `author`, `date`, `location` and exact `passage`. One reviewed excerpt can support multiple claims. For multiple excerpts, assign a distinct ID to each passage. Give any metadata or text change a new version.
5. Only a trusted reviewer or service should supply `review` with `claimId`, `sourceId`, `version`, reviewed `claim` and `passage` snapshots, `grade` and `reason`. Grades are `supported`, `weak`, `mismatch` and `unknown`. A weak review may include `limitedClaim`. Missing passages are marked unavailable. The controller detects absent and stale data. A matching snapshot alone cannot prove that a review is correct. Verify the scope, editorial decision and right to display each excerpt separately.

## Appearance and checks

Use the inherited font and set `--ux-ink`, `--ux-muted`, `--ux-surface`, `--ux-border`, `--ux-outline`, `--ux-subtle`, `--ux-action`, `--ux-hover`, `--ux-focus`, `--ux-radius` and `--ux-control-radius`. Keep a visible focus ring. Test the source name in context, reading order, Escape and return to marker with your screen reader and keyboard. Check high contrast and long excerpts at phone widths. Treat the displayed claim as a proposition under review. Publish only independently approved wording.
