<?php
declare(strict_types=1);

function respond(int $status, string $message): never
{
    http_response_code($status);
    header('Cache-Control: no-store');

    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $status === 200, 'message' => $message]);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><title>Print Order</title><p>',
            htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
            '</p><p><a href="print-order.html">Back to Print Order</a></p></html>';
    }
    exit;
}

function orderField(string $name, int $maxLength): ?string
{
    $value = $_POST[$name] ?? null;
    if (!is_string($value)) {
        return null;
    }

    $value = trim($value);
    if ($value === '' || strlen($value) > $maxLength * 4 || preg_match('/[\p{Cc}]/u', $value) !== 0) {
        return null;
    }
    return preg_match('/^.{1,' . $maxLength . '}$/usD', $value) === 1 ? $value : null;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Please submit your request from the Print Order page.');
}

if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site' || ($_POST['website'] ?? '') !== '') {
    respond(403, 'Please submit your request from the Print Order page.');
}

$photograph = orderField('photograph_name', 160);
$collection = orderField('collection_name', 160);
$phone = orderField('phone_number', 40);
if ($photograph === null || $collection === null || $phone === null ||
    preg_match_all('/\p{Nd}/u', $phone) < 3) {
    respond(422, 'Please enter a photograph, a collection and a valid phone number.');
}

$mailbox = 'info@ebtehajphotography.com';
$message = "Photograph: {$photograph}\nCollection: {$collection}\nPhone: {$phone}\n";
$headers = [
    'From' => 'Ebtehaj Photography <' . $mailbox . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

if (!@mail($mailbox, 'New print order request', chunk_split(base64_encode($message)), $headers)) {
    error_log('Print order: mail submission failed.');
    respond(503, 'We could not send your request. Please try again or email ' . $mailbox . '.');
}

respond(200, 'Thank you. Your print order request was sent. We will contact you shortly.');
