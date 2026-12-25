# Approve an agent action

Open [the compiled examples](build/index.html) in a modern browser. Keep the build folder together. Everything required to run the apps is included. No mail service, account or internet access is needed. Each host holds decisions in memory until the page reloads. Changing the lesson or framework starts a fresh simulation.

## Compare the two outcomes

An action on either side drives both panels. The left side deliberately illustrates a mistake. The right side shows the recommended behavior.

- **UX176 · Approval gate**. Decline before delivery. The right outbox stays empty. Reset and approve once.
- **UX508 · Reapprove a changed plan**. Choose Approve for Ava. Select Change to Jay and compare the outboxes. Decline, or approve Jay once. Close and reopen to inspect the result. Try changing the recipient while the panels are closed.
- **UX555 · Keyboard focus indicator**. Start from Reset. Tab through Decline and Approve, then go back with Shift + Tab. Use Option + Tab if macOS skips buttons. Check the target label under each message. Escape declines. Forced colors preserve the system highlight on both sides.

## Reuse in an app

Keep the host in charge of the draft and the receipt. See [the component guide](components/README.md) for the API, integration with existing design systems and the boundary between UI state and server authorization. Copy only the components you need from that directory. Never ship the broken examples from `lab/` in a product.

The files in `examples/` show state and events in each host. Plain JavaScript uses DOM properties and events, React uses state, Angular uses signals with a precompiled standalone component, and Vue uses a shallow ref. They all use the same portable controls. Each app loads separately. See [the bundled licenses](build/notices.txt).

## Rebuild and test

Use a supported Node 22.12+ or 24 installation with npm. Run these commands from this folder. The first install and Playwright browser setup need network access unless cached.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx --no-install playwright install chromium webkit
npm run test:hosts
```

The browser tests default to the standalone build. Pass `AIUX_BASE=http://127.0.0.1:8658/learn/approval/` to exercise a running copy of the catalog instead. Reports go to `review/` under the working directory. `BROWSERS=chromium` limits a development run to Chromium. Use both engines for release review. The tests reject nonlocal requests. Keyboard and accessibility results apply to these simulations only.
