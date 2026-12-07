# Co:De website

A responsive, static HTML/CSS/JavaScript website for Co:De. It includes the editorial redesign, two project case studies, an interactive four-step Build a Brief experience, browser-based PDF export, and Formspree enquiry submission.

## Files

- `index.html` — homepage, services, selected work, approach, FAQs and enquiry form
- `brief.html` — guided project-brief builder and review/send experience
- `styles.css` — responsive visual system and layouts
- `script.js` — mobile navigation and homepage Formspree submission
- `brief.js` — questionnaire, live summary, review/edit flow, PDF print/export and Formspree submission
- `assets/` — favicon and Open Graph graphic

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server. No build step or package manager is required.

## Deploy with GitHub Pages

1. Create or open the repository that will host the website.
2. Upload the contents of this folder (not the enclosing ZIP directory) to the repository root.
3. Commit and push the files to the branch you want to publish.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select your publishing branch (commonly `main`) and folder `/ (root)`, then save.
7. Wait for the Pages deployment to complete. If using a custom domain, configure it in Pages and update DNS as required.

The homepage is `index.html`; the briefing experience is available at `brief.html`.

## Forms

Both forms POST to the supplied Formspree endpoint `https://formspree.io/f/xwlognkg` using `fetch` and request JSON responses. The Build a Brief form includes all captured answers in the `project_brief` field, alongside the visitor's contact details. Both forms include the `_gotcha` honeypot and accessible success/error feedback.

Before launch, submit a real test from the deployed domain and confirm that Formspree has the correct recipient and that the notification email arrives. Formspree may require endpoint activation or domain verification depending on its account configuration.

## PDF export

The brief export opens a clean, print-ready document in a new browser tab and invokes the browser print dialog. Visitors can choose **Save as PDF**. This avoids a PDF library or paid service and keeps the site lightweight. If pop-ups are blocked, the browser downloads a printable HTML version that can be opened and saved as PDF.

## Notes

- The two project visuals are original CSS-built illustrative graphics, not screenshots of the actual learning modules.
- The email address is linked using `mailto:hello@co-de.co.uk`. A separate footer link opens the supplied IONOS mailbox page.
- Google Fonts are an optional external font enhancement; system sans-serif fallbacks are defined.
- No analytics, cookies, paid platform or server-side application is required.
- Check the final live deployment on current mobile and desktop browsers, and test Formspree delivery before publishing.
