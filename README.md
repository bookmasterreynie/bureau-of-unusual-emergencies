# Bureau of Unusual Emergencies

A responsive, static website for documenting highly specific everyday incidents and publishing a separate catalogue of absurd digital artifacts.

## What's included

- A homepage with clear routes into the two departments.
- A searchable emergency registry with category filters and seven illustrated case files.
- Individual case pages with response procedures, explanations, prevention guidance, and safety notes.
- A separate artifact catalogue with four actual downloadable files.
- A free, honorary monthly artifact selection system using browser `localStorage`.
- A suggestion form that prepares an email through the visitor's default email application, plus a copy-draft fallback.
- Responsive styling, accessibility basics, a custom Bureau seal, and a 404 page.
- No server, database, framework, build step, or paid hosting requirement.

## Before publishing: set the suggestion inbox

The owner email address was not supplied when this site was generated. Set it in `assets/js/config.js`:

```js
window.BUREAU_CONFIG = Object.freeze({
  suggestionEmail: "your-bureau-inbox@example.com"
});
```

Replace the example with the address that should receive suggestions. The visitor's **Prepare email suggestion** button then opens their default email application with the destination, subject, and message filled in. It does not send automatically. The copy-draft button works even before the inbox is configured.

## Publish with GitHub Pages (free)

1. Create a **public** GitHub repository, for example `bureau-of-unusual-emergencies`.
2. Upload the contents of this folder to the repository root. Do not upload the enclosing parent folder as an extra level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. GitHub will provide the published `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/` address after its deployment completes.

The site uses relative links, so it works from a GitHub Pages project URL as well as a custom domain. Keep the repository public for the free GitHub Pages setup described above.

## Optional Cloudflare Web Analytics (free)

The site includes an optional Cloudflare Web Analytics integration. It works with GitHub Pages and does **not** require Cloudflare to host, proxy, or manage your domain. Cloudflare currently describes Web Analytics as free; the free, non-proxied limit is 10 websites. A provider can change product terms in the future, so no third party can promise that a service will remain free forever. This project does not use any paid Cloudflare product.

### Enable it

1. Have an adult account owner/admin manage the Cloudflare account. Cloudflare's published policy says its services are not intended for people under 18.
2. In the Cloudflare dashboard, open **Web Analytics** and choose **Add a site**.
3. Enter the website hostname only (for example, `YOUR-USERNAME.github.io`), not `https://` and not the repository path. Finish adding the site.
4. Open **Manage site** and copy the JavaScript snippet Cloudflare provides. Find the value assigned to `token` in its `data-cf-beacon` JSON.
5. Open `assets/js/config.js` and paste only that token between the quotation marks for `cloudflareBeaconToken`:

   ```js
   window.BUREAU_CONFIG = Object.freeze({
     suggestionEmail: "your-bureau-inbox@example.com",
     cloudflareBeaconToken: "PASTE_CLOUDFLARE_TOKEN_HERE"
   });
   ```

6. Save and push the change to GitHub. The beacon loader is already included in every page and activates only when the token is non-empty. Leave the token blank to keep analytics fully disabled.
7. In Cloudflare, open **Web Analytics** and select the site to view page views and performance metrics. Initial data may take a few minutes to appear.

The script sends measurement data to Cloudflare's Web Analytics service. Cloudflare says the service collects limited performance information and does not track individual end users across customers' websites. The Bureau does not send membership email addresses or monthly selections to Cloudflare Analytics.

Official references: [Cloudflare Web Analytics setup](https://developers.cloudflare.com/web-analytics/get-started/), [data collection](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/), and [limits](https://developers.cloudflare.com/web-analytics/limits/).

## Command-line deployment

See the deployment commands supplied with this project handoff. They use Git and GitHub CLI (`gh`) to create a public repository, push this folder, and enable GitHub Pages from the `main` branch root.

## How honorary membership works

- A visitor enters an email address. The browser stores it in `localStorage` under `bue.member.email.v1`.
- The browser records one selected artifact per calendar month under `bue.member.redemption.v1`.
- The month is evaluated using the visitor's local device calendar.
- The email is not sent, verified, or stored on a server.
- There is no payment, account system, recurring billing, or cross-device membership.
- Clearing site data, switching browsers/devices, or editing browser storage can reset the local record.
- **This is an honor-system interface, not secure access control.** GitHub Pages serves public files; anyone who knows or discovers a download URL can access that file directly. The interface does not make the downloads private.

## Department separation

Emergency records live in `assets/js/data.js` as `BUREAU_EMERGENCIES`. Artifact records live separately in the same file as `BUREAU_ARTIFACTS`. They are rendered by separate page modules and have separate directories. Do not merge their datasets or templates.

## Editing the site

- Add or edit emergency case objects in `assets/js/data.js` inside `BUREAU_EMERGENCIES`.
- Add or edit artifact catalogue objects in `assets/js/data.js` inside `BUREAU_ARTIFACTS`.
- Put new downloadable files in `artifacts/downloads/` and make the matching artifact object's `file` value exactly match the filename.
- Shared visual styles are in `assets/css/main.css`.
- Page behavior is in `assets/js/site.js`.

Emergency and artifact data are deliberately kept independent. Do not place an emergency procedure in the artifact catalogue, or an artifact description in the emergency registry.

## Local preview

From this folder, run a simple local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Safety and privacy notes

- The site is informational and satirical, not an emergency dispatch service.
- Safety-sensitive case files prioritize safe actions and getting appropriate help.
- The membership email and redemption record are kept in the visitor's browser only.
- The suggestion flow opens a mail application; visitors review and send the email themselves.
- Do not ask visitors to submit passwords, private credentials, or sensitive personal information.

## Included digital artifacts

- `The_Spoon_Report.pdf` — a short report on why a spoon matters.
- `Toaster_Operator_Certificate.pdf` — an explicitly honorary, non-legal certificate.
- `The_Average_Rock_1920x1080.png` — 1920 × 1080 desktop wallpaper.
- `The_Cardboard_Box_Dossier_17_Pages.pdf` — a 17-page technical dossier.
