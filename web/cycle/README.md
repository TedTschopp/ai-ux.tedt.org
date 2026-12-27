# Explore bike trips

Open `build/index.html` to compare the seven data visualization patterns in plain JavaScript, React, Angular or Vue. Choose Harbor or Grove. Use the chart buttons, read their data tables or trigger a comparison from either side. An action affects both panels. Selecting one point inspects only that panel. Escape cancels a pending review. Reset clears both networks.

The networks, counts, service permissions, delays and forecasts are fictional. The demonstration keeps deliberate errors in `lab`. Use only the `components` directory to build an application.

## Build and test

Run `npm ci`, `npm run build` and `npm test` in this directory. With the matching Playwright versions of Chromium and WebKit installed, use `node tests/hosts.cjs` to run the same interactions across all four examples. See the framework adapters in `examples` and the component API and starter in `components`.

The chart data follows a fixed local example. Confirm server authorization, consent, network behavior, source quality and forecast calibration separately in the target app. Leave uncertain changes for human approval.
