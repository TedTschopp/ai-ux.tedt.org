# Agent coordination controls

Serve this folder on localhost. Open `example.html` to try a single writer. Check the supplied receipt, then reload and change the revision before checking again. A receipt for an older draft must never replace the current one.

Keep your existing design system. Import individual pure projections from `state.js` and pass the results to your own views. To fill gaps, import `controls.js` once and bind the `model` property on the corresponding element. Use `--ux-action`, `--ux-on-action`, `--ux-surface`, `--ux-ink`, `--ux-muted`, `--ux-border`, `--ux-focus` and `--ux-radius` for local styling.

`createRadio(pattern).present(context, view)` issues a new model. Supply an opaque context, a title and actions with unique keys and labels. Optional fields include detail, track, cards, lines, metrics, bars, progress, quote and stamps. Arrays of label/value pairs drive cards and metrics. Lines take name and status. Set pressed for toggles. The bubbling, composed `ux-radio` event carries pattern, context, version and action. Consume `event.detail` once through the same controller’s `accept`. Ignore null results. Call `suspend()` on close. Bind a fresh model after each change.

These functions display trusted host facts. They assume a validated schema. Check identity, permission, revision, scope, evidence and durable writes in the service. Never use these display checks as a policy engine. Canceling here cannot undo a dispatched operation. Verify real data flow before applying a correction. Keep uncertain changes pending approval.

| ID | Lesson | Element | Projection |
| --- | --- | --- | --- |
| UX359 | Arrange steps | `ux-rundown-flow` | `rundownFlow` |
| UX360 | Route a clip | `ux-branch-choice` | `branchChoice` |
| UX361 | Policy template | `ux-policy-template` | `policyTemplate` |
| UX362 | Save a skill | `ux-skill-recipe` | `skillRecipe` |
| UX363 | Find a specialist | `ux-specialist-route` | `specialistRoute` |
| UX364 | Supervisor | `ux-producer-review` | `producerReview` |
| UX365 | Reporting lines | `ux-agent-tree` | `agentTree` |
| UX366 | Choose a worker | `ux-worker-picker` | `workerPicker` |
| UX367 | Trace the route | `ux-dependency-map` | `dependencyMap` |
| UX368 | Team desk | `ux-shared-desk` | `sharedDesk` |
| UX369 | Presence | `ux-presence-list` | `presenceList` |
| UX370 | Join branches | `ux-parallel-join` | `parallelJoin` |
| UX371 | Combine slices | `ux-slice-count` | `sliceCount` |
| UX372 | Compare takes | `ux-take-selection` | `takeSelection` |
| UX373 | Judge a pair | `ux-pair-review` | `pairReview` |
| UX374 | Critique | `ux-independent-editor` | `independentEditor` |
| UX375 | Revision loop | `ux-revision-cycle` | `revisionCycle` |
| UX502 | Opposing views | `ux-proposal-review` | `proposalReview` |
| UX376 | Plan and act | `ux-observation-step` | `observationStep` |
| UX377 | Pipeline | `ux-stage-chain` | `stageChain` |
| UX378 | One writer | `ux-single-editor` | `singleEditor` |
| UX379 | Separate drafts | `ux-draft-boundary` | `draftBoundary` |
| UX380 | Overlapping edits | `ux-edit-conflict` | `editConflict` |
| UX381 | Brief | `ux-handoff-packet` | `handoffPacket` |
| UX382 | Timeline | `ux-ownership-trail` | `ownershipTrail` |
| UX383 | Messages | `ux-reply-thread` | `replyThread` |
| UX384 | Fallback | `ux-model-fallback` | `modelFallback` |
| UX385 | Versions | `ux-release-track` | `releaseTrack` |
| UX515 | Action catalog | `ux-action-offer` | `actionOffer` |
