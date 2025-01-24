<?php
require_once __DIR__ . '/../Endpoint.php';

class event_category {
    public static function GET() {
        global $db;
        die(json_encode(
            $db
                ->query("select distinct type_evenement from evenement")
                ->fetchAll()
        ));
    }

    public static function POST  () { die(json_encode(['error' => "unauthorized method"])); }
    public static function PUT   () { die(json_encode(['error' => "unauthorized method"])); }
    public static function DELETE() { die(json_encode(['error' => "unauthorized method"])); }
}