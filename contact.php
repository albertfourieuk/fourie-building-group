<?php
/**
 * Fourie Building Group — Optional Static-Host PHP Mailer
 * ---------------------------------------------------------------------------
 * To use this on standard NZ cPanel / shared PHP web hosting:
 * Set `contactForm.mode = "php"` in `js/config.js`.
 */

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$name    = trim(strip_tags($data['name'] ?? ''));
$company = trim(strip_tags($data['company'] ?? ''));
$email   = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone   = trim(strip_tags($data['phone'] ?? ''));
$service = trim(strip_tags($data['service'] ?? 'General Enquiry'));
$message = trim(strip_tags($data['message'] ?? ''));

if ($name === '' || !$email || $phone === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please complete all required fields.']);
    exit;
}

$to      = 'office@fouriebg.co.nz';
$subject = "New Website Enquiry ({$service}) — {$name}";

$body = "New enquiry submitted via www.fouriebg.co.nz\n"
      . "--------------------------------------------\n"
      . "Name: {$name}\n"
      . ($company !== '' ? "Company / School: {$company}\n" : '')
      . "Email: {$email}\n"
      . "Phone: {$phone}\n"
      . "Project Type: {$service}\n\n"
      . "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Fourie Building Group Website <noreply@fouriebg.co.nz>',
    'Reply-To: ' . $name . ' <' . $email . '>'
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Unable to send email on this server.']);
}
