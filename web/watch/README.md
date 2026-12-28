# Manage a bird count

Follow a bird count while the team works in the background. Replay an observation, catch up on decisions and plan a second count. Every sighting, alert, clock change and location event is simulated. The example never requests access to notifications or location.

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

In the repository, use `python3 tools/web_review.py --groups watch` after building. See the [component guide](components/README.md) for per-pattern usage. The tests compare the same actions in plain JavaScript, React, Angular and Vue. Check focus, spoken feedback, zoom and the active theme with actual users and devices. Schedules, activity, location and notifications use local fixtures. Verify the real scheduler, time zone rules, device permissions and alert delivery separately.
