# Fourie Building Group — Website (`www.fouriebg.co.nz`)

A modern, minimalist, Apple-inspired static website for **Fourie Building Group Ltd** (Tauranga, Bay of Plenty, New Zealand).

## Highlights
- **Zero-dependency static site** — pure HTML5, CSS3, and Vanilla JavaScript (no Node.js, database, or build step required).
- **Light & Dark Mode** — crisp Studio Light default with a navbar toggle for Dark Mode and vector SVG logos that stay razor-sharp in both themes.
- **Standout Dedicated School Sections** — each school project renders in its own multi-photo showcase card driven by `js/schools-data.js` so adding future school builds takes seconds.
- **Interactive Project Gallery** — filterable by category with a keyboard- and swipe-friendly full-screen frosted lightbox modal.
- **Mobile-first responsive design** — smooth experience across phones, tablets, and desktops.
- **Switchable Contact Form** — supports `mailto`, Formspree, Web3Forms, or the included `contact.php` mailer via a single setting in `js/config.js`.

---

## Uploading to Your Hosting Company (Quick Guide)

1. Download the latest website package (`.zip`) from the **Releases** tab on GitHub (or click **Code → Download ZIP**).
2. Extract the `.zip` file and upload **all contents** directly into your domain's web root folder (usually `public_html` or `www` in cPanel / Plesk / FTP).
3. Verify `https://www.fouriebg.co.nz` loads cleanly over HTTPS.

### Switching the Contact Form Mode
Open `js/config.js` and edit `contactForm.mode`:
- **`"php"`** — Uses the included `contact.php` script automatically on standard NZ shared/cPanel PHP hosts (sends directly to `office@fouriebg.co.nz`).
- **`"formspree"`** — Paste your free [Formspree](https://formspree.io) form URL into `formspreeEndpoint` (works on *any* static host, including GitHub Pages).
- **`"web3forms"`** — Paste your free [Web3Forms](https://web3forms.com) access key into `web3formsKey`.
- **`"mailto"`** — Default zero-config preview mode (opens the visitor's email client pre-addressed to `office@fouriebg.co.nz`).

---

## Replacing Placeholder Images & Adding New Schools
See [`IMAGE-REPLACEMENT-GUIDE.md`](IMAGE-REPLACEMENT-GUIDE.md) for step-by-step instructions (no coding background required).
