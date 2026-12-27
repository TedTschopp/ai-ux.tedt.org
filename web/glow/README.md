# Light a night garden

Open `build/index.html` and choose plain JavaScript, React, Angular or Vue. The action buttons compare both outcomes. The scene controls work within one illustration. The two gardens have separate records, and reset clears both. Press Escape to cancel a review. Everything happens in memory.

Try **Play lights** and pause the background. Under **Changing content**, replace a message during its reveal and try the postcard without hovering. Under **Layered controls**, scroll inside the schedule or move the opacity slider. Test the same paths with reduced motion and a narrow viewport.

The illustrations and failure examples live in `lab`. Use `components` for integration. See its README for decisions, typed input expectations, limitations and test steps. The instructional examples make no network requests and use no analytics. Production permissions, contrast on real imagery, screen reader announcements and native behavior require separate checks.

Run `npm ci`, `npm run build` and `npm test` in the extracted examples project. Install Playwright’s Chromium and WebKit for its pinned version and run `node tests/hosts.cjs`. The four adapters in `examples` use the same custom elements and state helpers.
