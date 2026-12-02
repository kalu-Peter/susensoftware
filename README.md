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

2. **Build.**

   ```bash
   npm run build
   ```

   This creates the `dist/` folder. It already contains `.htaccess`, `robots.txt`, `sitemap.xml` and `api/contact.php` from `public/`.

3. **Upload.** Upload the **contents** of `dist/` (not the folder itself) into the web root of susensoftware.de via FTP/SFTP or the host's file manager. Make sure hidden files are shown so `.htaccess` is uploaded too. Delete old files in `assets/` from previous releases if you want to keep the server tidy.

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
