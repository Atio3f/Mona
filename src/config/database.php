<?php
// TODO from .env
const DB_HOST = '192.168.14.120';
const DB_PORT = '5432';
const DB_NAME = 'monadev_bdmona';
const DB_USER = 'monadev';
const DB_PASSWORD = 'papayanipapa';

try {
    // Instance PDO
    $db = new PDO(
        'pgsql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';',
        DB_USER,
        DB_PASSWORD
    );

    // Options PDO
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $err) { die(json_encode(['error' => "Database connection failed {$err->getMessage()}"])); }