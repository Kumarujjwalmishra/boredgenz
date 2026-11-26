# Boredgenz

**Boredgenz** ([boredgenz.com](https://boredgenz.com/)) is a static awareness web platform built for curious minds, offering accessible reads across **Cultural**, **Historical**, **Study**, and **Social Affairs** topics.

## Repository Structure

- `index.html` — Semantic landing page with header navigation, hero snapshot, four knowledge pillars, interactive awareness feed, About Us section, digest signup preview, brief reader modal, and footer.
- `styles.css` — Responsive stylesheet, typography, category badges, modal styling, and mobile breakpoints.
- `script.js` — Client-side category filtering, search filtering, accessible brief modal reader, mobile menu toggle, and email form validation.
- `CNAME` — Custom domain configuration (`boredgenz.com`) for GitHub Pages.

## Key Features

- **Four Awareness Pillars:** Dedicated sections for Cultural, Historical, Study, and Social Affairs topics.
- **Filterable Awareness Feed:** Filter curated briefs by category or search by keyword, and open full takeaways in a modal reader.
- **About Us & Editorial Values:** Overview of Boredgenz's mission and principles.
- **Zero Build Dependencies:** Plain HTML, CSS, and vanilla JavaScript ready for static hosting.

## Local Preview

Because the site uses static files with no build step, you can serve the repository root with any static HTTP server, for example:

```bash
npx serve .
```

Or using Python:

```bash
python -m http.server 8000
```

## Deployment

This repository is hosted via **GitHub Pages** from the `master` branch and served at `boredgenz.com` via `CNAME`.
