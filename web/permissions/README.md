# Limit permissions

Open [the compiled examples](build/index.html) with the rest of the build folder intact. In **Run with**, choose plain JavaScript, React, Angular or Vue. Each host owns the request history and its two fictional documents. The session resets on reload and when changing lessons or frameworks.

**Permission by action, UX166.** Choose Allow one read and then Try write. Check the file status and counts. The faulty app changes the draft immediately. Decline in the recommended panel and select Read again. The second read waits. Close the panels, select a different document and reopen to check the scope.

**One-time permission, UX178.** Allow one read. With Read again, a new request ID appears. Decline it and try a write. Approve once, then choose Retry write. Compare the two write counts.

Every control drives the same request in both panels. The action history and counters reflect simulated effects. There is no real file access or backend authorization. For reuse take [the controls and controller](components/README.md) only. The lab includes deliberate failures.

## Rebuild

Use Node 22.12+ or Node 24 and npm. The first install needs a network connection unless the dependencies are cached.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx --no-install playwright install chromium webkit
npm run test:hosts
```

The host suite defaults to the compiled examples. Set `AIUX_BASE` to a local catalog comparison page to exercise the integrated lesson. Test output goes to `review/`. See [third-party notices](build/notices.txt).
