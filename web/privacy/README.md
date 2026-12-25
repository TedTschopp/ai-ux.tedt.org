# Make a privacy choice

Open [the compiled apps](build/index.html) with the build folder intact. Select plain JavaScript, React, Angular or Vue using Run with. Each app owns the profile data outside the controls. The framework selector and lesson links start fresh sessions. The comparison uses fictional profiles and an in-page paste area. It reads no account, browser storage or clipboard data.

- **Explicit opt-in · UX270**. Continue without touching either box. Then reset and opt in on the recommended side. Reopen and edit the saved decision. Switch profiles to test previous choices.
- **Implied consent · UX283**. This retired approach illustrates a failure. Use the UX270 correction. Try a previous refusal. Continuing should leave it off.
- **Sensitive data masking · UX277**. Test copy before and after Show. Press Escape to conceal the reference. Compare private and shared text and switch references while the panels are closed.

The left panel is intentionally defective. Use [the controller and components](components/README.md) in your app. Keep the entire lab folder out of production. See the [third-party licenses](build/notices.txt).

## Build and test

From the unpacked folder, use Node 22.12+ or 24 with npm. The initial dependency installation requires network access unless cached.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx --no-install playwright install chromium webkit
npm run test:hosts
```

Browser tests run the standalone apps unless `AIUX_BASE` points to a local catalog such as `http://127.0.0.1:8662/learn/privacy/`. Results are written to `review/`. The tests reject nonlocal requests.
