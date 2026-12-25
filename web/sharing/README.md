# Share a trip plan

Open `build/index.html` directly. Approve a partner, switch companies and try sending the request. Compare both results. Change trips to inspect independent decisions. Reset restores the original examples. The left side illustrates failures. Reuse only the controls in `components/`. The trip data, time, votes and service outcomes are fictional. No messages, requests for device access or real transfers occur.

The four entry points in `examples/` run plain JavaScript, React, Angular and Vue against the same twelve controls. See `components/README.md` for integration details. Use `python3 -m http.server 8675 --bind 127.0.0.1` from this directory to try the separate gallery example at `http://127.0.0.1:8675/components/example.html`.

## Reproduce the four hosts

Use Node 22.12 or later in the Node 22 line with npm. From the extracted directory run the following commands.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx playwright install chromium webkit
npm run test:hosts
```

The browser tests use local files and write results to `review/`. Verify authorization, persistent preferences, actual transfers, server time, cancellation and deletion in a controlled service fixture before adapting these examples. Test announcements manually with a screen reader.
