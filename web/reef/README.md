# Run a reef survey

Follow a photo survey from start to finish. Change the plan, inspect a failed tool call and keep the unblocked work moving. You control the clock and the survey events. No photos leave your device, and no tools or services run in the background.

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

In the repository, use `python3 tools/web_review.py --groups reef` after building. See the [component guide](components/README.md) for per-pattern usage. The tests compare the same actions in plain JavaScript, React, Angular and Vue. Check focus, spoken feedback, zoom and the active theme with actual users and devices. The survey, clock, queue and tool responses are simulated. Test the real events, assistive technology and timing in the target app.
