<?php
declare(strict_types=1);

$isContact = ($_GET['form'] ?? '') === 'contact';

function respond(int $status, string $message): never
{
    global $isContact;
    http_response_code($status);
    header('Cache-Control: no-store');

    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $status === 200, 'message' => $message]);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        $title = $isContact ? 'Contact' : 'Print Order';
        $path = $isContact ? '/contact' : '/print-order';
        echo '<!doctype html><html lang="en"><meta charset="utf-8"><title>', $title, '</title><p>',
            htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
            '</p><p><a href="', $path, '">Back to ', $title, '</a></p></html>';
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
    respond(405, 'Please submit your request from the website form.');
}

if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site' || ($_POST['website'] ?? '') !== '') {
    respond(403, 'Please submit your request from the website form.');
}

$mailbox = 'info@ebtehajphotography.com';
if ($isContact) {
    $email = orderField('email', 254);
    $message = $_POST['message'] ?? null;
    if ($email === null || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
        !is_string($message) || strlen($message) > 12000 ||
        preg_match('/^.{1,3000}$/usD', trim($message)) !== 1 ||
        preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $message) !== 0) {
        respond(422, 'Please enter a valid email address and a message of up to 3,000 characters.');
    }
    $subject = 'New website contact message';
    $message = "From: {$email}\n\n" . trim($message);
    $success = 'Thank you. Your message was sent.';
} else {
    $photograph = orderField('photograph_name', 160);
    $collection = orderField('collection_name', 160);
    $phone = orderField('phone_number', 40);
    if ($photograph === null || $collection === null || $phone === null ||
        preg_match_all('/\p{Nd}/u', $phone) < 3) {
        respond(422, 'Please enter a photograph, a collection and a valid phone number.');
    }
    $subject = 'New print order request';
    $message = "Photograph: {$photograph}\nCollection: {$collection}\nPhone: {$phone}\n";
    $success = 'Thank you. Your print order request was sent. We will contact you shortly.';
}
$headers = [
    'From' => 'Ebtehaj Photography <' . $mailbox . '>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
];

if ($isContact) {
    $headers['Reply-To'] = $email;
}

if (!@mail($mailbox, $subject, chunk_split(base64_encode($message)), $headers)) {
    error_log('Website form: mail submission failed.');
    respond(503, 'We could not send your request. Please try again or email ' . $mailbox . '.');
}

respond(200, $success);
