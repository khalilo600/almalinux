<?php

// ----------------------------------------------------------------
// 28_REST_APIs.php
// ----------------------------------------------------------------

// This file demonstrates the basic principles of a REST API router in plain PHP.
// In a real application, you would use a framework like Laravel or Symfony for this.

header("Content-Type: application/json");

// --- Mock Database ---
// In a real app, this data would come from a database.
$users = [
    1 => ['name' => 'John Doe', 'email' => 'john.doe@example.com'],
    2 => ['name' => 'Jane Smith', 'email' => 'jane.smith@example.com'],
    3 => ['name' => 'Peter Jones', 'email' => 'peter.jones@example.com'],
];

// --- Basic Router ---
$method = $_SERVER['REQUEST_METHOD'];
$request_uri = $_SERVER['REQUEST_URI'];

// Simple way to parse the URL. A real router would be more robust.
// Example URIs: /28_REST_APIs.php/users, /28_REST_APIs.php/users/1
$path = parse_url($request_uri, PHP_URL_PATH);
$path_parts = explode('/', $path);

// Find the script name and get the parts after it
$script_name_parts = explode('/', $_SERVER['SCRIPT_NAME']);
$script_name = end($script_name_parts);
$api_path_index = array_search($script_name, $path_parts);
$api_parts = array_slice($path_parts, $api_path_index + 1);

$resource = $api_parts[0] ?? null;
$resource_id = $api_parts[1] ?? null;

// --- Handle the Request ---
if ($resource !== 'users') {
    http_response_code(404);
    echo json_encode(['error' => 'Resource not found']);
    exit;
}

switch ($method) {
    case 'GET':
        if ($resource_id) {
            // Get a single user
            if (isset($users[$resource_id])) {
                echo json_encode($users[$resource_id]);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'User not found']);
            }
        } else {
            // Get all users
            echo json_encode($users);
        }
        break;

    case 'POST':
        // Create a new user
        // In a real app, you would get data from php://input
        $new_user_data = json_decode(file_get_contents('php://input'), true);
        if ($new_user_data) {
            $new_id = count($users) + 1;
            $users[$new_id] = $new_user_data;
            http_response_code(201); // Created
            echo json_encode(['message' => 'User created', 'id' => $new_id, 'data' => $users[$new_id]]);
        } else {
            http_response_code(400); // Bad Request
            echo json_encode(['error' => 'Invalid data']);
        }
        break;

    case 'PUT':
        // Update a user
        if ($resource_id && isset($users[$resource_id])) {
            $update_data = json_decode(file_get_contents('php://input'), true);
            $users[$resource_id] = array_merge($users[$resource_id], $update_data);
            echo json_encode(['message' => 'User updated', 'data' => $users[$resource_id]]);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
        }
        break;

    case 'DELETE':
        // Delete a user
        if ($resource_id && isset($users[$resource_id])) {
            unset($users[$resource_id]);
            http_response_code(204); // No Content
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'User not found']);
        }
        break;

    default:
        http_response_code(405); // Method Not Allowed
        echo json_encode(['error' => 'Method not allowed']);
        break;
}

?>