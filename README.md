# AI Lab Pro UI

Static dashboard UI for **AI Lab Pro** — agents, DevOps views, and monitoring surfaces.

**Live:** https://ai-lab-pro.pages.dev/

## Stack

- HTML / CSS / JavaScript
- Webpack (dev + production configs)

## Settings (Local LAN)

In **Settings → Local**, set **Local host / IP** (Base Domain is hidden). In **Server**, set **Base Domain** (Local host / IP is hidden). Local links use `http://<host>:<port>`.

## Run locally

```bash
npm install
npm start
```

Build for production:

```bash
npm run build
```

The standalone deployment serves the contents of `dist/`. The Nginx dashboard has its own HTML shells in the infrastructure repository.

## License

See `LICENSE.txt`.

## Service catalog

`js/service-catalog.js` is generated from AI Lab Pro's Compose profiles and
dashboard metadata. Update the infrastructure catalog and run
`make dashboard-catalog dashboard-catalog-check` in the infrastructure
checkout to refresh both dashboards. If this checkout is elsewhere, pass its
path as `DASHBOARD_UI_DIR`. Commit the generated asset here alongside the
corresponding catalog change in the infrastructure repository.

Use `npm run build` to verify the generated asset is included in production.

## Docker

Build a versioned image with `docker build -t ai-lab-pro-ui:0.0.1 .` or
tag it under your registry namespace. Node and Webpack run during the build.
Nginx serves the compiled dashboard on container port 80. AI Lab Pro manages
the container and publishes it on a loopback port by default.
For builds that use an npm mirror, pass its URL with
`--build-arg NPM_CONFIG_REGISTRY=<url>`. Dependencies still use the lockfile.
