-- Jalankan di phpMyAdmin (hPanel -> Databases -> MySQL -> phpMyAdmin)
CREATE TABLE IF NOT EXISTS rsvp (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  kehadiran ENUM('Hadir','Tidak Hadir') NOT NULL,
  comment TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
