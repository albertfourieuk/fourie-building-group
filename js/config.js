/**
 * Fourie Building Group — Site & Contact Form Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to switch how the contact form delivers enquiries, or to
 * update phone numbers, email address, or office details in one place.
 */

window.FBG_CONFIG = {
  businessName: "Fourie Building Group Ltd",
  email: "office@fouriebg.co.nz",
  phones: [
    { display: "021 272 6724", href: "tel:+64212726724" },
    { display: "027 212 8011", href: "tel:+64272128011" }
  ],
  address: "22 Rainey Crescent, Papamoa Beach, Tauranga 3118",
  hours: "Monday – Friday, 7:30am – 5:00pm",

  /**
   * SWITCHABLE CONTACT FORM SETTINGS
   * -------------------------------------------------------------------------
   * Choose one of the 4 modes below by changing `mode`:
   *
   * 1. "mailto"     (Default for GitHub Pages preview — zero setup needed.
   *                  Opens the visitor's email app pre-filled to office@fouriebg.co.nz.)
   *
   * 2. "formspree"  (Recommended for static hosting — free tier at https://formspree.io.
   *                  Paste your form endpoint URL into `formspreeEndpoint`.)
   *
   * 3. "web3forms"  (Alternative free static form service at https://web3forms.com.
   *                  Paste your access key into `web3formsKey`.)
   *
   * 4. "php"        (For traditional NZ cPanel / shared PHP web hosting.
   *                  Uses the included `./contact.php` script automatically.)
   */
  contactForm: {
    mode: "mailto",
    formspreeEndpoint: "https://formspree.io/f/REPLACE_WITH_YOUR_ID",
    web3formsKey: "REPLACE_WITH_YOUR_ACCESS_KEY",
    phpEndpoint: "./contact.php"
  }
};
