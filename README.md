# Susen Software

Website for **https://susensoftware.de**: used Microsoft license packages for companies and public-sector organisations. React + TypeScript + Vite.

## Development

```bash
npm install
npm run dev
```

## Deploying to production (Apache shared hosting)

1. **Contact form e-mail.** The form posts to `api/contact.php`, which sends the inquiry to `info@susensoftware.de` over SMTP using the server, port, encryption and login set in `mail-config.php`. The host must run PHP 8.

   Copy `server/mail-config.example.php` to `mail-config.php`, enter the mailbox password and upload it **one level above the web root** (not reachable from the web). If that is not possible, put it in `api/mail-config.php` next to `contact.php`; `api/.htaccess` blocks direct access to it. `mail-config.php` is git-ignored: never commit it.

   Local testing (optional): run `php -S localhost:8000 -t public` with `public/api/mail-config.php` in place, add `VITE_API_PROXY=http://localhost:8000` to `.env.local`, then `npm run dev`.

2. **Build the deploy package.**

   ```bash
   npm run deploy
   ```

   This builds the site into `dist/` and packs it into `deploy/susensoftware.zip` (including `.htaccess`, `robots.txt`, `sitemap.xml` and `api/`). The zip contains the SMTP password: do not share or commit it (`deploy/` is git-ignored).

3. **Upload to IONOS.** Either
   - **Webspace Explorer** (IONOS panel → Hosting → Webspace): open the site's folder, upload `susensoftware.zip`, right-click → *Extract*, then delete the zip; or
   - **SFTP** (credentials under Hosting → SFTP & SSH, host `access-xxxx.webspace-data.io`, port 22): extract the zip locally and upload its **contents** into the site's folder. Show hidden files so `.htaccess` is included.

   Before uploading a new release you can delete the old `assets/` folder; the file names change with every build.

4. **Hosting panel.** Point both `susensoftware.de` and `www.susensoftware.de` at this web root and enable the free SSL certificate (Let's Encrypt) for both. The `.htaccess` then redirects everything to `https://susensoftware.de`.

### What `.htaccess` does

- Redirects `http://` and `www.` to `https://susensoftware.de` (one 301 redirect).
- Serves `index.html` for app routes, so `/shop`, `/about` and `/contact` work on refresh and from direct links.
- Redirects the removed `/licenses` page to the home page.
- Caches the hashed files in `/assets` for a year and always revalidates `index.html`, so new releases show up immediately.
- Enables gzip compression and basic security headers.

### Checklist after going live

- Open `https://susensoftware.de/contact` directly and reload: the page should load, not a 404.
- Send a test inquiry and confirm it arrives in the admin inbox.
- Add the site to Google Search Console and submit `https://susensoftware.de/sitemap.xml`.

## Test deployment on Vercel

Vercel does not run PHP, so there the form uses the Node function `api/contact.js` instead (the frontend calls `/api/contact`, which is this function on Vercel and `contact.php` on Apache). Set these under Vercel → Project → Settings → Environment Variables, then redeploy:

| Name | Example |
| --- | --- |
| `SMTP_HOST` | `mail.example.com` |
| `SMTP_PORT` | `465` |
| `SMTP_ENCRYPTION` | `ssl` (or `tls` for STARTTLS on 587) |
| `SMTP_USERNAME` | `sender@example.com` |
| `SMTP_PASSWORD` | mailbox password |
| `SMTP_FROM` | optional, defaults to `SMTP_USERNAME` |
| `MAIL_TO` | comma-separated recipients, e.g. `info@susensoftware.de,someone@example.com` |
