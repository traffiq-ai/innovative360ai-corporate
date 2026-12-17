# Innovative 360 AI

[Innovative 360 AI](https://www.innovative360ai.com/) offers custom mobile and web app development, AI integration, and interface design. The corporate site uses React 18, React Router 7, Vite 7, and plain CSS.

## Local development

Use Node 22.12 or later on the Node 22 release line. Install the locked dependencies and run the site locally.

```sh
npm ci
npm run dev
```

Run `npm run build` for the production build and email exposure check, then `npm run preview` to check the result.

## Pages

| Route | Content |
|---|---|
| `/` | Featured app previews, services, selected work, project process |
| `/about` | Studio and approach |
| `/contact` | Project brief, email draft and copy options |
| `/work/effortarc`, `/work/medrecord` | Project examples and app support links |
| `/products` | Redirect to the portfolio at `/#work` |
| `/privacy`, `/terms`, `/sms-terms` | Existing corporate policies |
| `/effortarc/`, `/medrecord/` | Standalone app pages with their own privacy, support, and product resources |

## Maintaining the site

Edit the homepage in `src/pages/Home.jsx`. The two project pages share their content and screenshots with the homepage through `src/pages/Products.jsx`. Keep links to the standalone pages in `public/effortarc` and `public/medrecord` as ordinary browser links with trailing slashes.

Use `src/components/ProtectedEmail.jsx` for corporate addresses. The contact form prepares a draft in the visitor’s email client or copies the brief for webmail. The visitor sends the message. See [implementation notes](docs/implementation-status.md) for the limits of the address protection.

## Deployment

Pushing to `main` triggers the Build and Deploy workflow. GitHub Actions builds the site, syncs `dist/` to the corporate S3 bucket in us-west-2 and invalidates CloudFront when the distribution ID is configured. Both the apex and www domains use the same distribution. Its custom 404 response serves the React entry point.

The sync removes files that are missing from the build. Include the latest app support assets from `main` in every release. The separate scheduling app and CRM subdomains have their own deployments.
