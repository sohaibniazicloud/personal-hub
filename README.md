# Sohaib Khan Niazi · Personal Hub

A personal links page, designed for the Instagram bio and hosted at **https://links.sohaibkhanniazi.cloud** after deployment.

The redesign used the installed [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design). The skill is development guidance and is not a runtime dependency.

The visual identity follows the supplied portfolio reference: deep teal, a subtle grid, bold Manrope typography, cyan accents, and amber calls to action. A featured portfolio card leads into LinkedIn, YouTube, and contact cards. The mobile layout keeps the profile and links compact.

**Repository:** [sohaibniazicloud/personal-hub](https://github.com/sohaibniazicloud/personal-hub)

**Production URL:** https://links.sohaibkhanniazi.cloud

GitHub Pages publishes `main` from the repository root. The `links` subdomain is dedicated to this site; the apex portfolio remains on its existing hosting.

## Technology and behavior

- Semantic HTML, modern CSS, vanilla JavaScript; no installation, bundler, or build step.
- Locally hosted fonts, SVG icons, monogram, texture, favicons, and sharing artwork. No runtime third-party requests before following a link.
- Real HTML links work with JavaScript disabled. External destinations use `noopener noreferrer` and announce that they open a new tab.
- Email copying uses the Clipboard API, an older-browser compatibility path, and a selectable address when copying is blocked.
- Visible keyboard focus, a skip link, accessible landmarks, minimum 44px interactive targets, reduced-motion support, and safe-area spacing.
- No analytics, cookies, tracking, embedded media, or service worker.

## Local development

From this directory, run:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open **http://127.0.0.1:4173**. Stop the server with `Ctrl+C`. Refresh after editing; there is no compilation. Use a local HTTP server rather than opening `index.html` as a file, because external SVG symbols and clipboard behavior depend on the browser’s origin rules.

To test on a phone on the same trusted Wi-Fi network:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Visit `http://YOUR_COMPUTER_LAN_IP:4173`. This temporarily exposes the project directory to that network; stop the server afterward. Clipboard access over HTTP on a phone can be denied, in which case the selectable-email fallback is expected. The final HTTPS site supports the secure Clipboard API, subject to browser permissions.

## Project layout

```text
personal-hub/
├── index.html                 # Content, links, SEO, optional photograph path
├── styles.css                 # Responsive design and motion
├── script.js                  # Progressive enhancements
├── assets/
│   ├── fonts/                 # Manrope + its OFL license
│   ├── profile/README.md      # Photograph instructions; no portrait supplied
│   ├── icons.svg              # Shared SVG symbols
│   ├── monogram.svg
│   ├── favicon.svg
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── social-preview.svg     # Editable sharing artwork
│   └── social-preview.png     # Actual 1200 × 630 sharing image
├── CNAME
├── .nojekyll
├── .gitignore
├── robots.txt
├── sitemap.xml
└── README.md
```

## Update personal information

`index.html` is the source of truth for visible personal information and destination links. It includes comments marking the profile and links. Keep URLs in the HTML so the page remains usable without JavaScript.

| Content | Update location |
| --- | --- |
| Name and introduction | Profile section in `index.html` |
| LinkedIn, Portfolio, YouTube, Contact | Four `.destination` anchors in `index.html` |
| Email address | Contact `mailto:` link |
| Footer name | Footer in `index.html` |
| Browser title and search/sharing text | `<head>` metadata in `index.html` |
| Palette, spacing, typography | Variables and rules in `styles.css` |
| Identity artwork | `assets/monogram.svg`, `assets/favicon.svg`, `assets/social-preview.svg` |

The copy button reads the Say hello link automatically; the email is not duplicated in JavaScript. The footer year updates automatically, with a static fallback. Photo alternative text is derived from the name heading.

If changing the domain, update `CNAME`, canonical URL, Open Graph URL and image URL, Twitter image URL, `robots.txt`, `sitemap.xml`, and the sharing artwork. Relative asset paths also support a GitHub project subdirectory.

## Add a profile photograph

1. Supply your own square photograph, ideally 400 × 400 pixels, exported as WebP under 100 KB.
2. Save it as `assets/profile/photo.webp`. Remove unwanted EXIF/location metadata before publishing.
3. Change the avatar’s `data-photo=""` in `index.html` to `data-photo="assets/profile/photo.webp"`.
4. Refresh and check the crop. Adjust `.avatar-photo { object-position: 50% 35%; }` if necessary.

The initials stay visible until the image loads successfully, including when the file is absent or JavaScript is disabled. To return to initials, empty `data-photo`. No stock or generated portrait is included.

## Sharing images and typography

The Open Graph and Twitter metadata reference the included **PNG**, not the SVG; sharing crawlers have broader PNG support. The SVG is the editable source. After editing it, export a new `assets/social-preview.png` at exactly 1200 × 630 using a browser or vector editor that loads the local fonts. Keep the PNG filename aligned with the metadata. Regenerate the raster favicon and Apple touch icon if changing the favicon design.

Manrope is self-hosted under the SIL Open Font License; see `assets/fonts/OFL-Manrope.txt`. Original font files: [Google Fonts Manrope directory](https://github.com/google/fonts/tree/main/ofl/manrope). System sans-serif text displays immediately while the font loads.

## Git and GitHub setup

The project is connected to `sohaibniazicloud/personal-hub`. To work from another computer, clone the existing repository:

```bash
git clone https://github.com/sohaibniazicloud/personal-hub.git
cd personal-hub
```

A public repository works with GitHub Free; private repository Pages availability depends on the account plan. The initialization commands below are only for setting up a new, empty remote; do not rerun them in this checkout.

Run locally:

```bash
git init -b main
git add index.html styles.css script.js assets CNAME .nojekyll .gitignore README.md robots.txt sitemap.xml
git diff --cached --stat
git commit -m "Create personal hub"
git remote add origin https://github.com/sohaibniazicloud/personal-hub.git
git push -u origin main
```

Authenticate with GitHub’s supported credential manager, SSH, or a personal access token when prompted; do not put tokens in files or remote URLs. If a Git repository or remote already exists, inspect `git status` and `git remote -v` first rather than reinitializing it.

## Custom domain ownership verification

Before connecting DNS, verify domain ownership in **GitHub account Settings → Pages**, rather than repository settings:

1. Choose **Add a domain** and enter `links.sohaibkhanniazi.cloud`.
2. GitHub supplies a DNS TXT record name and unique token. Copy the exact values; do not invent a verification token.
3. In Hostinger’s DNS zone for `sohaibkhanniazi.cloud`, add the supplied TXT record. If the UI appends the zone automatically, use the relative name GitHub’s record requires.
4. Return to GitHub and choose **Verify** once the record resolves. Retain the TXT record afterward.

Verifying the parent domain is also supported and covers immediate subdomains, but only do so when its GitHub ownership relationship is understood. Verification itself does not require changing apex web records. See [GitHub’s domain verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

## GitHub Pages configuration

In `sohaibniazicloud/personal-hub` → **Settings → Pages**:

1. Under **Build and deployment**, select **Deploy from a branch**.
2. Select branch **main**, folder **/ (root)**, and save.
3. Set **Custom domain** to `links.sohaibkhanniazi.cloud` and save **before** adding the web CNAME in DNS.
4. Keep the committed `CNAME` containing only `links.sohaibkhanniazi.cloud`. If GitHub creates a configuration commit, pull it before the next push.

`.nojekyll` bypasses Jekyll processing. No custom build pipeline or workflow file is needed; GitHub manages its branch publishing process. Future pushes to `main` publish automatically once Pages is enabled.

See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Hostinger CNAME configuration

In Hostinger, open **Domains → sohaibkhanniazi.cloud → DNS / Nameservers** and add:

| Field | Value |
| --- | --- |
| Type | CNAME |
| Name | `links` |
| Target | `sohaibniazicloud.github.io` |
| TTL | Provider default |

Use a hostname as the target: no protocol, slash, or repository name. If a conflicting record already exists **at `links`**, inspect its purpose before changing it. DNS must be managed at the authoritative provider; Hostinger is applicable only when its nameservers serve this zone.

**Keep all apex (`@`), `www`, portfolio, mail, and nameserver records unchanged.** No new hosting plan or Hostinger website is required. Do not point the apex to GitHub Pages. The existing portfolio at `sohaibkhanniazi.cloud` stays on its existing hosting.

Reference: [Hostinger CNAME records](https://www.hostinger.com/support/4738777-how-to-manage-cname-records-at-hostinger/).

## HTTPS

After GitHub accepts the domain and DNS resolves correctly, wait for its certificate, then enable **Enforce HTTPS** in repository **Settings → Pages**. GitHub provides the certificate. Provisioning and DNS propagation are not instantaneous; retry later if the control is initially unavailable. All website assets are relative/local, so there is no mixed-content dependency.

If certificate issuance remains blocked, check the Pages domain status, the exact CNAME target, conflicting records at `links`, and existing CAA policy. Diagnose existing policy before making unrelated DNS changes. Follow [GitHub’s HTTPS troubleshooting](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## DNS verification and troubleshooting

These commands are read-only. Run after you approve and perform deployment:

```bash
# Authoritative DNS provider
dig +short NS sohaibkhanniazi.cloud

# Expected: sohaibniazicloud.github.io.
dig +short CNAME links.sohaibkhanniazi.cloud

# Compare public resolvers while propagation completes
dig @1.1.1.1 +short CNAME links.sohaibkhanniazi.cloud
dig @8.8.8.8 +short CNAME links.sohaibkhanniazi.cloud

# Check the TXT name supplied by GitHub (replace the placeholder)
dig +short TXT YOUR_GITHUB_VERIFICATION_RECORD_NAME

# Alternative when dig is unavailable
nslookup -type=CNAME links.sohaibkhanniazi.cloud

# Inspect HTTPS and sharing image once deployed
curl -I https://links.sohaibkhanniazi.cloud/
curl -I https://links.sohaibkhanniazi.cloud/assets/social-preview.png

# Confirm the existing portfolio still responds
curl -I https://sohaibkhanniazi.cloud/
```

On Windows PowerShell: `Resolve-DnsName links.sohaibkhanniazi.cloud -Type CNAME`.

| Symptom | Check |
| --- | --- |
| GitHub 404 | Repository Pages source is `main` / root, successful publishing run, `index.html` exists with matching case |
| DNS error | Edit at authoritative DNS provider; `links` CNAME target has no path or protocol |
| Some devices see old content | DNS caches, TTL, browser cache, latest GitHub publishing run |
| Missing styles/icons | Case-sensitive filenames and relative paths; serve locally over HTTP |
| Copy button blocked | Use selectable email or Contact; clipboard permission varies in embedded browsers |
| Preview image not updated | PNG was re-exported and pushed; crawlers may retain cached previews |
| Existing portfolio issue | Compare its previous DNS records; this project needs only the `links` web record and a verification TXT |

GitHub’s [custom-domain troubleshooting guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages) covers further DNS and certificate issues.

## Local validation

The redesigned interface was validated in an isolated headless Chrome browser on December 29, 2026:

- Responsive layouts at 320, 360, 390, 430, 768, 1024, 1440, and 1920px; no horizontal overflow.
- Desktop and mobile screenshots inspected; local fonts and SVG symbols load successfully.
- Keyboard order and visible focus; four links remain available with JavaScript disabled.
- Real clipboard write/read, copied-state reset, denied-permission/manual-selection fallback, legacy compatibility, and retry after failure.
- Photograph loading and missing-image initials fallback; reduced-motion styles.
- 200% text sizing at 320, 390, 768, 1024, and 1440px without horizontal overflow.
- axe-core 4.10.3: 41 passing rules and zero reported violations at desktop and mobile sizes. Gradient contrast required manual review; main and secondary text contrast passed separate calculations. This automated check is not a full accessibility certification.
- JavaScript syntax, local file references, SVG/XML parsing, sharing-image dimensions, exact CNAME content, and empty `.nojekyll` checked.
- Portfolio and YouTube responded HTTP 200. LinkedIn returned HTTP 999 to the automated request; its exact supplied URL is retained and requires a manual check.

QA tools were temporary and are not production dependencies. The initial page loads approximately 190 KB of uncompressed local resources; the larger sharing PNG is for social crawlers and is not loaded by the page.

## Review before publishing

Check desktop and phone layouts, all four destinations, keyboard focus, email copying and its denied-permission fallback, and reduced-motion mode. Test the final HTTPS page from an actual Instagram bio on iOS and Android: desktop browser emulation cannot reproduce every in-app browser or mail-client behavior. Social crawlers can fetch the included preview image only after the domain is deployed and publicly reachable.

Do not add credentials to this repository. GitHub Pages serves static files publicly. Changes pushed to `main` publish automatically when Pages is enabled.
