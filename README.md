# Sleep Aquarium Site

Static support and privacy site for `おやすみ水槽` / `Sleep Aquarium`.

Planned production URLs:

- `https://sleepaquarium.mizuno.app/`
- `https://sleepaquarium.mizuno.app/support/`
- `https://sleepaquarium.mizuno.app/privacy/`

## Local Preview

```bash
python3 -m http.server 4175
```

Then open:

- `http://localhost:4175/`
- `http://localhost:4175/support/`
- `http://localhost:4175/privacy/`

## Cloudflare Pages

- Framework preset: `None`
- Build command: none
- Build output directory: `/`
- Custom domain: `sleepaquarium.mizuno.app`
- Support contact: `sleepaquarium@mizuno.app`

## Before App Store Submission

- Confirm the site is live over HTTPS.
- Set App Store Connect URLs:
  - Support URL: `https://sleepaquarium.mizuno.app/support/`
  - Privacy Policy URL: `https://sleepaquarium.mizuno.app/privacy/`
- Create or confirm Cloudflare Email Routing for `sleepaquarium@mizuno.app`.
