<?php
/**
 * Contact form endpoint: receives the inquiry as JSON and sends it to the
 * company inbox over SMTP. 'encryption' => 'ssl' uses implicit TLS (usually port 465),
 * 'tls' uses STARTTLS (usually port 587).
 *
 * SMTP credentials live in mail-config.php (never committed). It is looked up
 *   1. one level above the web root:  <web root>/../mail-config.php   (preferred)
 *   2. next to this file:             <web root>/api/mail-config.php
 * See server/mail-config.example.php in the repository.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $success, string $message): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

// ---------------------------------------------------------------- config
$config = null;
foreach ([dirname(__DIR__, 2) . '/mail-config.php', __DIR__ . '/mail-config.php'] as $path) {
    if (is_file($path)) {
        $config = require $path;
        break;
    }
}
if (!is_array($config) || empty($config['password']) || $config['password'] === 'YOUR-MAILBOX-PASSWORD') {
    error_log('contact.php: mail-config.php missing or has no password');
    respond(500, false, 'E-mail sending is not configured on the server.');
}
$config += [
    'host' => 'smtp.ionos.de',
    'port' => 587,
    'encryption' => 'tls',
    'username' => 'info@susensoftware.de',
    'from' => 'info@susensoftware.de',
    'from_name' => 'Susen Software website',
    'to' => 'info@susensoftware.de',
];

// 'to' may be one address, a comma-separated list or an array.
$config['to'] = array_values(array_filter(array_map('trim',
    is_array($config['to']) ? $config['to'] : explode(',', (string) $config['to']))));

// ---------------------------------------------------------------- input
$raw = file_get_contents('php://input', false, null, 0, 65536);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, false, 'Invalid request.');
}

/** Single-line field: trimmed, control characters (incl. CR/LF) removed, length-limited. */
function field(array $d, string $key, int $max = 200): string
{
    $v = isset($d[$key]) && is_scalar($d[$key]) ? (string) $d[$key] : '';
    $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
}

// Honeypot: real visitors never fill the hidden "website" field.
if (field($data, 'website') !== '') {
    respond(200, true, 'Sent.');
}

$name = field($data, 'name');
$email = field($data, 'email');
$company = field($data, 'company');
$phone = field($data, 'phone', 60);
$topic = field($data, 'topic');
$language = field($data, 'language', 40);
$quantity = field($data, 'quantity', 12);
$product = field($data, 'product');
$license = field($data, 'license');
$productDescription = field($data, 'productDescription', 1000);
$productFeatures = field($data, 'productFeatures', 1000);
$message = isset($data['message']) && is_string($data['message']) ? $data['message'] : '';
$message = mb_substr(trim(str_replace(["\r\n", "\r"], "\n", $message)), 0, 10000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please fill in your name, a valid e-mail address and a message.');
}

// ---------------------------------------------------------------- rate limit (5 per 10 min per IP)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/susen-contact-' . hash('sha256', $ip);
$now = time();
$hits = array_filter(
    is_file($rateFile) ? (array) json_decode((string) file_get_contents($rateFile), true) : [],
    fn($t) => is_int($t) && $t > $now - 600
);
if (count($hits) >= 5) {
    respond(429, false, 'Too many requests. Please try again in a few minutes.');
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode(array_values($hits)), LOCK_EX);

// ---------------------------------------------------------------- message
$subject = $product !== ''
    ? "New inquiry: $product (" . ($quantity !== '' ? $quantity : '1') . '×)'
    : 'New inquiry: ' . ($topic !== '' ? $topic : 'Contact form');

$lines = [
    'Name' => $name,
    'E-mail' => $email,
    'Company' => $company !== '' ? $company : 'n/a',
    'Phone' => $phone !== '' ? $phone : 'n/a',
    'Topic' => $topic,
    'Language' => $language,
];
if ($product !== '') {
    $lines += [
        'Product' => $product,
        'License type' => $license,
        'Quantity' => $quantity !== '' ? $quantity : '1',
        'Product description' => $productDescription,
        'Product features' => $productFeatures,
    ];
}
$body = '';
foreach ($lines as $label => $value) {
    if ($value !== '') {
        $body .= "$label: $value\n";
    }
}
$body .= "\nMessage:\n$message\n\n--\nSent from the contact form on susensoftware.de (IP $ip)\n";

$encode = fn(string $s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
$domain = substr(strrchr($config['from'], '@') ?: '@localhost', 1);
$headers = [
    'Date: ' . date('r'),
    'From: ' . $encode($config['from_name']) . ' <' . $config['from'] . '>',
    'To: ' . implode(', ', array_map(fn($a) => "<$a>", $config['to'])),
    'Reply-To: ' . $encode($name) . ' <' . $email . '>',
    'Subject: ' . $encode($subject),
    'Message-ID: <' . bin2hex(random_bytes(16)) . '@' . $domain . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
// Base64 lines never start with ".", so no SMTP dot-stuffing is needed.
$mime = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n"));

// ---------------------------------------------------------------- SMTP
try {
    smtp_send($config, $mime);
} catch (Throwable $e) {
    error_log('contact.php: ' . $e->getMessage());
    respond(502, false, 'Your message could not be sent. Please try again.');
}
respond(200, true, 'Sent.');

function smtp_send(array $c, string $mime): void
{
    $ssl = strtolower((string) $c['encryption']) === 'ssl';
    $context = stream_context_create(['ssl' => ['peer_name' => $c['host'], 'crypto_method' => STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT]]);
    $sock = @stream_socket_client(($ssl ? 'tls' : 'tcp') . "://{$c['host']}:{$c['port']}", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
    if (!$sock) {
        throw new RuntimeException("connect failed: $errstr ($errno)");
    }
    stream_set_timeout($sock, 20);

    $read = function () use ($sock): array {
        $text = '';
        while (($line = fgets($sock, 1024)) !== false) {
            $text .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return [(int) substr($text, 0, 3), trim($text)];
    };
    $cmd = function (?string $line, int $expect) use ($sock, $read): void {
        if ($line !== null) {
            fwrite($sock, $line . "\r\n");
        }
        [$code, $text] = $read();
        if ($code !== $expect) {
            $shown = $line !== null && str_starts_with($line, 'AUTH') ? 'AUTH' : (string) $line;
            throw new RuntimeException("SMTP '$shown' expected $expect, got: $text");
        }
    };

    try {
        $ehlo = 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost');
        $cmd(null, 220);
        $cmd($ehlo, 250);
        if (!$ssl) {
            $cmd('STARTTLS', 220);
            if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
                throw new RuntimeException('STARTTLS handshake failed');
            }
            $cmd($ehlo, 250);
        }
        $cmd('AUTH LOGIN', 334);
        $cmd(base64_encode($c['username']), 334);
        $cmd(base64_encode($c['password']), 235);
        $cmd('MAIL FROM:<' . $c['from'] . '>', 250);
        foreach ($c['to'] as $rcpt) {
            $cmd('RCPT TO:<' . $rcpt . '>', 250);
        }
        $cmd('DATA', 354);
        $cmd($mime . "\r\n.", 250);
        fwrite($sock, "QUIT\r\n");
    } finally {
        fclose($sock);
    }
}
