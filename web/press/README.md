# Run a print desk

Open `build/index.html`. Choose **Tool access → Review access → Only Noon → Allow selected**. One side uses the accepted scope. The other reads every proof. Reset, try the Sea job and switch back to inspect the separate state. The clock, phone, workers, paper and roles are all simulated.

Use the controls in `components/` for implementation. The files in `lab/` compare deliberate errors and recommended behavior. The four framework examples in `examples/` connect to the same elements. See `components/README.md` for the event contract, helper functions and design tokens.

From the extracted directory run `python3 -m http.server 8680 --bind 127.0.0.1` and open [the proofreader](http://127.0.0.1:8680/components/example.html) to try the controls with book chapters.

## Reproduce the examples

Use Node 22.12 or later in the Node 22 line and npm.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx playwright install chromium webkit
npm run test:hosts
```

Test your service decisions, deadlines, device responses and saved changes with disposable fixtures. Check focus and spoken announcements with your supported assistive technology.
