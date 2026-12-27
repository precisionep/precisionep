# Precision Headlight & Detail

Responsive, single-page storefront for precisionep.com, built with HTML, CSS and vanilla JavaScript.

## Local development

Use Node.js 22 or later.

```sh
npm install
npm run dev
```

Open http://localhost:8000. Set the PORT environment variable to use a different port.

```sh
npm run build
```

The build writes the deployable static site to dist/.

## Vercel

Import the GitHub repository precisionep/precisionep into Vercel as a new project. Use the repository root. The checked-in vercel.json selects the Other framework preset, runs npm run build and publishes dist/. No environment variables are required for the current static site.

Git-connected deployments can build changes from main automatically. Configure the production domain precisionep.com in the Vercel project when ready and follow the domain instructions shown there. This repository configuration does not itself create a Vercel project or attach the domain.

## Content

To preview the proposed announcement, append `?announcement=preview` to the page URL. The $75 grand-opening campaign is active. Set active to false to disable it. Edit config/announcements.js to update the campaign, availability and dates. Update the campaign ID when launching a new offer. The popup respects a seven-day dismissal period. Availability is maintained manually in the configuration; set remaining to 0 when all offers are claimed.

## Included

- Responsive navigation, hero, business information, pricing, service area, gallery and review placeholders, FAQ and inquiry form.
- Original vector headlight illustration and temporary geometric brand mark.
- The inquiry form prepares a draft in the visitor's email application addressed to the current email in the business specification. The visitor must send it. No server receives or stores submissions.

## Before launch

- Replace the temporary mark with the official logo and add genuine, approved restoration photographs and verified reviews.
- Confirm proposed prices, hours, promotion eligibility and availability with the business owner. Add confirmed social profile URLs.
- Connect a serverless inquiry endpoint and email provider for delivery and customer acknowledgments. Photo uploads and automated notifications remain unimplemented.
- Publish approved privacy and service terms, and complete analytics and domain setup.
- The illustration is original concept artwork and does not depict a completed customer restoration.