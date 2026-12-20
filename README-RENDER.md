# VISIONLIP AI - Render deployment package

This package is the standalone Next.js frontend configured for static export. It is intended for a Render **Static Site**, not a Render Web Service.

## Deploy using GitHub in a browser

1. Create a new GitHub repository, for example `VISIONLIP-Render`.
2. Upload the *contents* of this folder to the repository root. The root must contain `package.json`, `app/`, `lib/`, `workers/`, `scripts/`, `next.config.ts`, and `render.yaml`.
3. In Render, choose **New + → Static Site**, connect that repository, and select branch `main`.
4. Use these settings:
   - Build command: `npm install && npm run build`
   - Publish directory: `out`
5. Create the Static Site.

The included `render.yaml` records the same build and publish configuration for Blueprint-based setup. If Render asks for a Root Directory, leave it blank or use `.`.

## Important limitations

- The site is statically exported. It does not require a running Node server after the build.
- The visual speech model is fetched by the browser from Hugging Face when inference is requested. This is not included in this repository because the model is large. Availability, bandwidth, and model licensing remain subject to the model host and upstream terms.
- The browser-side inference path has not been end-to-end verified against a real model in this package. A successful Render build does not prove that model inference works on every browser/device.
- The referenced upstream model is restricted to non-commercial research use according to its model card. Do not use it for commercial purposes without obtaining appropriate rights.
