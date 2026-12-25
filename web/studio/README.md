# Organize a photo library

Open `build/index.html` directly. Review the proposed move, keep Pier in the original album and run the edited plan. Compare both sides. Switch albums or reset to try another path. The illustrated albums, clock, agent and activity records are local simulations. No files are read or changed. Advance the clock with the controls provided.

The left side illustrates the mistake. Reuse the controls in `components/`. The four hosts in `examples/` show how to connect plain JavaScript, React, Angular and Vue. See `components/README.md` for the event contract and design tokens. From the extracted directory, run `python3 -m http.server 8677 --bind 127.0.0.1` and open [the print queue](http://127.0.0.1:8677/components/example.html) to try the controls in a different setting.

## Reproduce the four hosts

Use Node 22.12 or later in the Node 22 line with npm.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx playwright install chromium webkit
npm run test:hosts
```

Test the real worker, persistence, authorization and rollback with disposable fixtures before connecting live data. Check focus, spoken announcements and touch operation on your supported devices.
