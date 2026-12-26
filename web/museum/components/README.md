# Evidence and trust controls

Use the controls and tokens already in your application. Import the functions in `state.js` for decisions you can verify locally. To supply missing UI, import `controls.js` once and create the element in the table. Serve `example.html` locally for a title review with a revision conflict.

Pass a nonempty item ID and a view to `createMuseum(id).present(item, view)`. Assign the returned snapshot to the element's `model`. A view needs a title and actions with unique keys and labels. It can supply a detail, lines with name and status, label/value metrics and label/percentage bars. The scene slot accepts artwork. Use the optional peek property for focusable citation text. For an export, provide a marked SVG that your application creates locally from trusted drawing commands. Software cannot establish authenticity from the mark.

Listen for `ux-museum`, then pass `event.detail` to that controller’s `accept` method. Check its result before handling a decision. Re-present after any change of object or revision. Call `suspend()` on close. Rejecting a duplicate on the client cannot stop a duplicate delivered to your service. Recheck the current object, grant, version and fields on the server. Treat unverified changes as proposals.

| Record | Custom element | Helper |
| --- | --- | --- |
| UX236 | `ux-counterevidence` | `conflict` |
| UX231 | `ux-source-shelf` | `sources` |
| UX506 | `ux-passage-preview` | `passage` |
| UX233 | `ux-check-claim` | `independent` |
| UX235 | `ux-uncertain-fragment` | `resolve` |
| UX224 | `ux-origin-disclosure` | `attribution` |
| UX225 | `ux-export-mark` | `marking` |
| UX226 | `ux-authorship-trail` | `contributions` |
| UX227 | `ux-model-record` | `provenance` |
| UX228 | `ux-issuer-details` | `credential` |
| UX229 | `ux-capability-limit` | `readable` |
| UX234 | `ux-confidence-scope` | `estimate` |
| UX237 | `ux-independent-votes` | `votes` |
| UX238 | `ux-evidence-timeline` | `snapshot` |
| UX239 | `ux-decision-reasons` | `explain` |
| UX240 | `ux-what-if-result` | `scenario` |
| UX241 | `ux-work-summary` | `summary` |
| UX242 | `ux-pending-checks` | `outstanding` |
| UX246 | `ux-action-roles` | `roles` |
| UX247 | `ux-review-diff` | `titlePatch` |
| UX243 | `ux-task-history` | `history` |
| UX244 | `ux-group-review` | `groupRate` |
| UX245 | `ux-transparency-sheet` | `publicReport` |
| UX248 | `ux-run-comparison` | `compareRuns` |
| UX249 | `ux-variant-outcomes` | `eligible` |

Use `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-action`, `--ux-on-action`, `--ux-subtle`, `--ux-border`, `--ux-outline`, `--ux-radius`, `--ux-control-radius` and `--ux-focus` for host tokens. Test the final contrast, keyboard order, status announcements and text resizing in your application. Supply only public excerpts and authorized display data.
