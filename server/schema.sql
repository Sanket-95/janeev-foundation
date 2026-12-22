-- Janeev Foundation — banners table
-- MySQL 5.7+/8.0. Run once against a fresh `janeev` database.

CREATE DATABASE IF NOT EXISTS janeev
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE janeev;

CREATE TABLE IF NOT EXISTS banners (
  sr_no           INT UNSIGNED    NOT NULL AUTO_INCREMENT,   -- srno / primary key
  banner_name     VARCHAR(150)    NOT NULL,                  -- friendly label, e.g. "Homepage Hero - Monsoon 2026"
  file_name       VARCHAR(255)    NOT NULL,                  -- image filename, must exist in /public/banners/
  publisher_name  VARCHAR(150)    NOT NULL,                  -- who uploaded/approved this banner
  display_order   INT UNSIGNED    NOT NULL DEFAULT 0,        -- carousel order among active banners (ascending)
  is_active       TINYINT(1)      NOT NULL DEFAULT 1,        -- isactive: show/hide without deleting
  created_at      DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (sr_no),
  INDEX idx_active_order (is_active, display_order)
) ENGINE=InnoDB;

-- Admin login accounts. Password is plain text by request (no hashing).
CREATE TABLE IF NOT EXISTS logincrd (
  id         INT           AUTO_INCREMENT PRIMARY KEY,
  user       VARCHAR(100)  NOT NULL,
  password   VARCHAR(255)  NOT NULL,
  roll       VARCHAR(50)   NOT NULL,
  is_enable  TINYINT(1)    NOT NULL DEFAULT 1
);

-- No login is seeded here on purpose — create one with:
--   node scripts/createAdmin.js <username> <password> [roll]

-- Seed the banners already on the site (crossfade carousel order 1, 2).
INSERT INTO banners (banner_name, file_name, publisher_name, display_order, is_active)
VALUES
  (
    'Homepage Hero Banner',
    'janeevbanner.png',
    'Admin',
    1,
    1
  ),
  (
    'Homepage Hero Banner - Tree Plantation',
    'janeevbanner3.png',
    'Admin',
    2,
    1
  );
