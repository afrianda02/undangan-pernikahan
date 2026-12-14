<?php
// RSVP endpoint - PHP + MySQL (Hostinger)
// POST (JSON) -> simpan; GET -> daftar terbaru dulu.
header('Content-Type: application/json; charset=utf-8');

// --- Konfigurasi DB: isi dari hPanel -> Databases -> MySQL ---
$DB_HOST = '127.0.0.1';
$DB_NAME = 'wedding';        // ganti nama database
$DB_USER = 'root';           // ganti username DB
$DB_PASS = 'rootpassword';   // ganti password DB
$TABLE   = 'rsvp';

try {
    $pdo = new PDO("mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4", $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'DB connection failed']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (!is_array($data)) { $data = $_POST; }

    $nama = trim((string)($data['nama'] ?? ''));
    $kehadiran = trim((string)($data['kehadiran'] ?? ''));
    $comment = trim((string)($data['comment'] ?? ''));

    // validasi
    if ($nama === '' || strlen($nama) > 100) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Nama wajib diisi (maks 100 karakter)']);
        exit;
    }
    if (!in_array($kehadiran, ['Hadir', 'Tidak Hadir'], true)) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Kehadiran tidak valid']);
        exit;
    }
    if (strlen($comment) > 1000) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'error' => 'Comment maksimal 1000 karakter']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO {$TABLE} (nama, kehadiran, comment, created_at) VALUES (?, ?, ?, NOW())");
        $stmt->execute([$nama, $kehadiran, $comment]);
        echo json_encode(['ok' => true, 'id' => $pdo->lastInsertId()]);
    } catch (Throwable $e) {
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'Gagal menyimpan']);
    }
    exit;
}

// GET: terbaru dulu
try {
    $stmt = $pdo->query("SELECT id, nama, kehadiran, comment, created_at FROM {$TABLE} ORDER BY created_at DESC, id DESC LIMIT 50");
    $rows = $stmt->fetchAll();
    echo json_encode(['ok' => true, 'data' => $rows]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Gagal membaca data']);
}
