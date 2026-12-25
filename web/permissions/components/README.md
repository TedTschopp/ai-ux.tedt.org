# Permission prompts

Use `ux-action-permission` for UX166 when separating reads from writes and `ux-one-time-permission` for UX178 when a person should see a single request ID. Both views accept the same model and emit the same decision event. Use `createPermissionFlow` with your existing design system when it already supplies a good prompt.

## Run the starter

Host this folder locally with `python3 -m http.server 8680 --bind 127.0.0.1` and open [the example](http://127.0.0.1:8680/example.html). The ES modules in this starter require a web server. The compiled demonstration applications can also run offline by opening their build/index.html.

## Connect the host

```js
import {createPermissionFlow} from './state.js';
import './controls.js';

const flow = createPermissionFlow();
const prompt = document.querySelector('ux-action-permission');
prompt.model = flow.request({
  id: 'R17', actor: 'Atlas', target: 'brief-7',
  operation: 'write', label: 'Studio brief', change: 'Mark the draft Reviewed.'
});
prompt.addEventListener('ux-permission', event => {
  const decision = flow.decide(event.detail);
  prompt.model = flow.state;
  if (decision?.phase === 'approved') submitForServiceReview(decision.request);
});
```

Implement `submitForServiceReview` in your host. Supply a stable, unique request ID and a trustworthy description. Use only `read` or `write`. A write must include a specific change. The controller snapshots the supplied strings. Render untrusted labels as text in any replacement view.

- Keep the controller in the host across component remounts. Assign the returned model after each request. Use a new ID for a new operation, even if the document and action are identical. Call `suspend()` on close or loss of context. Discard the entire controller at the end of its bounded session.
- The bubbling, composed `ux-permission` event carries `action`, `revision` and `requestId`. With your own controls, send those same values to `decide` using the revision and ID captured when you rendered the action. A late, repeated or invalid command returns `null`. A valid result is `declined` or `approved`. Only the latter indicates a new decision to submit.
- Reusing an approved ID with matching details produces `duplicate`. Check the original outcome without performing the operation again. Changed, cancelled or declined requests under a used ID are blocked. A prompt tracks intent. Never infer that a remote operation succeeded from the decision alone.
- Verify identity, current access, resource, exact intended change and one-time use in the service. Record the outcome atomically with the effect and return it on a valid retry. On timeout, reconcile against the original ID. These examples model a single browser session. They provide no server, durable receipt store or cross-device authorization.
- To move keyboard focus to Decline on a new prompt, call `focusFirst()` after rendering. Escape declines while the choices have focus. Restore focus to the initiating control or the next appropriate action and announce the actual outcome. Test keyboard and screen reader behavior in the host.

Adjust `--ux-ink`, `--ux-action`, `--ux-action-ink`, `--ux-surface`, `--ux-muted`, `--ux-outline`, `--ux-border`, `--ux-radius`, `--ux-control-radius`, `--ux-hover` and `--ux-focus`. CSS parts include `scope`, `title`, `description`, `primary` and `secondary`.

For service design, see OWASP’s [authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) and [transaction authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html).
