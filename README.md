# Orbital Templars

React + Vite website for Orbital Templars and its PlowBack platform. Content about the platform, applications and mission is based on the supplied PlowBack pitch deck. The platform demo MP4 is a stream copy of the supplied video, retaining its original 750 × 674 resolution, 30 fps frame rate, and video quality. Its audio track was omitted. The contact form uses a server endpoint to send email through Gmail SMTP.

## Run locally

Install Node.js 22.12+ (or Node 24 LTS), then open a terminal in this folder:

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173 (http://localhost:5173 also works where localhost resolves to IPv4). Stop with Ctrl+C. Vite binds to the loopback interface only, not your LAN. Do not override the host option if you want to keep it local.

For the contact form, run `npm start` in a second terminal. The Vite server forwards `/api` requests to it. Set `GMAIL_APP_PASSWORD` in the server environment to enable delivery. Never put the password in source files or the browser bundle.

## Build and preview

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:4173. The generated dist folder is a production copy; Vite preview serves it locally. Installing npm packages and sending mail require internet access.
For the production-style server, run `npm start` and open http://127.0.0.1:8000.

## Features

- Responsive homepage matching the navy, cream and gold design
- Original shield logo, local platform demo video, SVG interface icons
- Mobile menu, anchor navigation, accessible application tabs with arrow-key support
- Contact form: validates name, email and message, then sends the enquiry to paulsavu99@gmail.com with the visitor's address as Reply-To. A configured Gmail app password is required.
- Reduced-motion still image, visible keyboard focus and skip link

## Scope

This is a website, not a connected forecasting platform. The demo video and interface card are illustrative; no live data, model inference, or accounts are included. Application copy describes the intended use cases.

## Databricks deployment

The deployed app runs `server.js` from `app.yaml`. Its `GMAIL_APP_PASSWORD` environment variable references the app resource named `secret`, which reads the `gmail-app-password` key in the `orbitaltemplars` secret scope. After building, `npm run deploy:prepare` creates a minimal `.deploy` directory containing the server and production assets. Upload it with `databricks workspace import-dir .deploy /Workspace/Users/paulsavu99@gmail.com/orbitaltemplars --overwrite`, then deploy with `databricks apps deploy orbitaltemplars --source-code-path /Workspace/Users/paulsavu99@gmail.com/orbitaltemplars`.

## Editing

- Page content/components: src/main.jsx
- Colors, typography and responsive layout: src/styles.css
- Images: public/assets/
- Local server settings: vite.config.js
- Contact API and static server: server.js
- Databricks runtime: app.yaml
