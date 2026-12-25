# Recover an order

Open `build/index.html` directly. Choose a lesson and a framework. Place an order, retry it after the simulated timeout, then compare order counts. Switch orders to inspect independent state. Reset restores both. The left panel demonstrates a failure for teaching. Use only the code in `components/` for application controls.

The four entry points in `examples/` wire the same nine custom elements to plain JavaScript, React, Angular and Vue. The host controls the state, handles one event at a time and cancels scheduled work. See `components/README.md` and serve `components/example.html` over HTTP for an independent example.

## Reproduce the examples

Run the following from the extracted archive with Node 22.12 or later in the Node 22 line and npm.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx playwright install chromium webkit
npm run test:hosts
```

The host tests use local files and write their results to `review/`. Choose `BROWSERS=chromium` for one engine. To inspect the starter, run `python3 -m http.server 8669 --bind 127.0.0.1` from this folder and open `http://127.0.0.1:8669/components/example.html`.

All records are fictional and held in memory. Use sample details only. The transcript is silent and the pulse is a diagram. The lab has no order service, microphone, playback or device actuator. Confirm real duplicate prevention, retry budgets and permissions with a test service. Check announcement order with a screen reader and confirm interruption and pulse behavior on the target device.
