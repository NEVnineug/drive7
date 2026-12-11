<?php
/**
 * Lead form handler for drive7.com.ua.
 *
 * Sends every application to the school's email and, if configured, to a Telegram chat.
 * Responds with JSON to fetch() requests and redirects to /dyakuyemo/ for plain form posts.
 *
 * Configuration: edit the constants below or create config.php next to this file
 * (it is git-ignored) that defines any of them.
 */
if (is_file(__DIR__ . '/config.php')) {
    require __DIR__ . '/config.php';
}
defined('LEAD_EMAIL_TO')   || define('LEAD_EMAIL_TO', 'driveplus7@gmail.com');
defined('LEAD_EMAIL_FROM') || define('LEAD_EMAIL_FROM', 'no-reply@drive7.com.ua');
defined('TELEGRAM_TOKEN')  || define('TELEGRAM_TOKEN', '');   // e.g. 123456:ABC...
defined('TELEGRAM_CHAT')   || define('TELEGRAM_CHAT', '');    // e.g. -1001234567890

header('X-Content-Type-Options: nosniff');
$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond(bool $ok, string $error = '', int $code = 200): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . ($ok ? '/dyakuyemo/' : '/kontakti/?error=1'), true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 'Method not allowed', 405);
}

// Honeypot: bots fill the hidden "website" field.
if (!empty($_POST['website'])) {
    respond(true);
}

// Basic per-IP rate limit: 5 submissions per 10 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/drive7_rl_' . md5($ip);
$now = time();
$hits = is_file($rlFile) ? array_filter(array_map('intval', explode(',', (string) file_get_contents($rlFile))), fn($t) => $t > $now - 600) : [];
if (count($hits) >= 5) {
    respond(false, 'Too many requests', 429);
}
$hits[] = $now;
@file_put_contents($rlFile, implode(',', $hits));

$clean = static function (string $key, int $max = 120): string {
    $v = trim((string) ($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $v);
    return mb_substr($v, 0, $max);
};

$name     = $clean('name', 60);
$phone    = $clean('phone', 30);
$category = $clean('category', 40);
$intent   = $clean('intent', 60);
$source   = $clean('source', 60);
$page     = $clean('page', 300);

$digits = preg_replace('/\D+/', '', $phone);
if (mb_strlen($name) < 2 || strlen($digits) < 10 || strlen($digits) > 13) {
    respond(false, 'Validation failed', 422);
}

$lines = [
    'Нова заявка з сайту drive7.com.ua',
    '',
    "Ім’я: $name",
    "Телефон: $phone",
    'Категорія: ' . ($category !== '' ? $category : '—'),
];
if ($intent !== '') $lines[] = "Запит: $intent";
$lines[] = 'Форма: ' . ($source !== '' ? $source : '—');
if ($page !== '') $lines[] = "Сторінка: $page";
$lines[] = 'Час: ' . date('d.m.Y H:i');
$text = implode("\n", $lines);

$sent = false;

// Email
$subject = '=?UTF-8?B?' . base64_encode('Заявка з сайту: ' . $name . ($category ? " ($category)" : '')) . '?=';
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: =?UTF-8?B?' . base64_encode('Сайт Драйв+7') . '?= <' . LEAD_EMAIL_FROM . '>',
];
if (LEAD_EMAIL_TO !== '' && function_exists('mail')) {
    $sent = @mail(LEAD_EMAIL_TO, $subject, $text, implode("\r\n", $headers)) || $sent;
}

// Telegram (optional)
if (TELEGRAM_TOKEN !== '' && TELEGRAM_CHAT !== '') {
    $ctx = stream_context_create(['http' => [
        'method'  => 'POST',
        'header'  => 'Content-Type: application/x-www-form-urlencoded',
        'content' => http_build_query(['chat_id' => TELEGRAM_CHAT, 'text' => $text]),
        'timeout' => 6,
    ]]);
    $res = @file_get_contents('https://api.telegram.org/bot' . TELEGRAM_TOKEN . '/sendMessage', false, $ctx);
    $sent = ($res !== false && strpos($res, '"ok":true') !== false) || $sent;
}

respond($sent, $sent ? '' : 'Delivery failed', $sent ? 200 : 500);
