# AMPNorth website

Source for [ampnorth.ca](https://ampnorth.ca), "Paving Canada's Electric Future".

A plain static site (HTML, CSS, a little JavaScript, no build step) hosted on **Azure Static Web Apps** and deployed by GitHub Actions.

## Structure

```
site/                          Everything that gets published
  index.html                   Home
  vehicles.html                Vehicles (coming soon)
  charging.html                Charging network and site hosts
  why-electric.html            Incentives and savings
  about.html                   About AMPNorth
  faq.html                     FAQ
  contact.html                 Contact and sign-up
  404.html                     Not-found page
  assets/css, assets/js, assets/img
  staticwebapp.config.json     Clean URLs, 404 page, security headers
.github/workflows/azure-static-web-apps.yml
```

## Run locally

```
cd site
python3 -m http.server 8080
```

Open http://localhost:8080. (Clean URLs such as `/about` are handled by Azure; locally use `/about.html`.)

## Deploying to Azure

1. In the Azure portal, create a **Static Web App** (Free plan is fine), deployment source **Other**.
2. Open the new app, choose **Manage deployment token**, and copy the token.
3. In GitHub: **Settings > Secrets and variables > Actions > New repository secret**, name `AZURE_STATIC_WEB_APPS_API_TOKEN`, paste the token.
4. Every push to `main` deploys to production. Each pull request gets its own preview URL, removed when the PR closes.

Until the secret exists the workflow skips the deploy step with a warning instead of failing.

### Custom domain (ampnorth.ca)

In the Static Web App, open **Custom domains**:

- `www.ampnorth.ca`: add a CNAME record pointing to the app's `*.azurestaticapps.net` hostname.
- `ampnorth.ca` (apex): add the TXT validation record Azure shows, then an ALIAS/ANAME (or Azure DNS alias) record to the app. Azure issues the SSL certificate automatically.

## Sign-up form

There is no form backend yet. Submitting the sign-up form opens the visitor's email app with their details pre-filled to `info@ampnorth.ca` (or `sales@ampnorth.ca` for business charging interest). Swap this for a form service or an Azure Function when ready.

## Content rule

Do not name any vehicle manufacturer, its models, technologies or origin anywhere in this repository until the partnership is announced.
