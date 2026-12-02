<?php
/**
 * SMTP settings for public/api/contact.php.
 *
 * Copy this file to mail-config.php on the server and enter the mailbox password.
 * Best place: one level ABOVE the web root (not reachable from the web), e.g.
 *   /mail-config.php           when the site lives in /htdocs or /susensoftware
 * Alternative: next to contact.php, i.e. <web root>/api/mail-config.php
 *
 * Never commit the real file.
 */
return [
    'host' => 'mail.example.com',
    'port' => 465,
    'encryption' => 'ssl',                 // 'ssl' = implicit TLS (465), 'tls' = STARTTLS (587)
    'username' => 'sender@example.com',
    'password' => 'YOUR-MAILBOX-PASSWORD',
    'from' => 'sender@example.com',        // must be the mailbox you log in with
    'from_name' => 'Susen Software website',
    'to' => ['info@susensoftware.de'],    // recipients of the inquiries (one or more)
];
