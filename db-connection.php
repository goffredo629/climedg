<?php

function climed_db_connect($profile)
{
    $configFile = __DIR__ . '/db-config.local.php';
    if (!is_file($configFile)) {
        error_log('CLIMED database configuration file is missing.');
        http_response_code(500);
        die('Database configuration is missing.');
    }

    $config = require $configFile;
    if (!is_array($config) || !isset($config[$profile]) || !is_array($config[$profile])) {
        error_log('CLIMED database configuration profile is missing or invalid.');
        http_response_code(500);
        die('Database configuration is invalid.');
    }

    $database = $config[$profile];
    foreach (['host', 'dbname', 'user', 'password'] as $key) {
        if (!isset($database[$key]) || !is_string($database[$key]) || $database[$key] === '') {
            error_log('CLIMED database configuration contains a missing or invalid value.');
            http_response_code(500);
            die('Database configuration is invalid.');
        }
    }

    $connectionParts = [];
    foreach (['host', 'dbname', 'user', 'password'] as $key) {
        $escapedValue = str_replace(['\\', "'"], ['\\\\', "\\'"], $database[$key]);
        $connectionParts[] = $key . "='" . $escapedValue . "'";
    }

    $connection = pg_connect(implode(' ', $connectionParts));
    if ($connection === false) {
        error_log('CLIMED database connection failed.');
        http_response_code(500);
        die('Database connection failed.');
    }

    return $connection;
}
