# Plan a night of observations

Process a set of telescope images. Compare an estimate with a receipt, track the remaining credits and see what a faster preview leaves out. All images, measurements, credits and timing are simulated. No purchases or external processing take place.

Open `build/index.html` locally or serve `build` over loopback. Choose a lesson and use either panel. Both panels receive the same command. Switch records to check isolation, close and reopen, or reset the exercise. The intentionally faulty behavior stays in `lab`. Use `components` in an application.

## Rebuild the downloaded project

Use Node 22.12 or newer with npm, then run these commands from the extracted example archive.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
node_modules/.bin/playwright install chromium webkit
npm run test:hosts
```

In the repository, use `python3 tools/web_review.py --groups orbit` after building. See the [component guide](components/README.md) for per-pattern usage. The tests compare the same actions in plain JavaScript, React, Angular and Vue. Check focus, spoken feedback, zoom and the active theme with actual users and devices. Credit totals and performance estimates use fictional data. Confirm the real metering service, workload, charge rules and account boundaries separately.
