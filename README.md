# CZone Software — Website

Marketing website for **czonesoftware.com**, built with Next.js 14 (App Router) + Tailwind CSS.

CZone Software India Pvt. Ltd. is an India-based IT services, staffing and operations company. Zoho services are no longer offered on this site. Visitors looking for Zoho are sent to [/zoho](/zoho), which points them to [ZLogica](https://www.zlogica.com).

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Before publishing

Highlighted amber text in square brackets is still waiting on the owner. Do not invent client names, numbers, certifications or testimonials. The only public email on the site is `info@czonesoftware.com`.

`/services` and `/success-stories` permanently redirect to `/zoho`.

## Structure

```
app/
  layout.jsx
  page.jsx
  about/page.jsx
  contact/page.jsx
  web-services/page.jsx
  zoho/page.jsx
  it-staffing-services/page.jsx
  managed-it-operations/page.jsx
  application-infrastructure-support/page.jsx
  project-management-as-a-service/page.jsx
  back-office-services/page.jsx
components/
  Header.jsx
  Footer.jsx
```
