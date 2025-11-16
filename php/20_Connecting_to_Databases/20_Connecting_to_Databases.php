<?php

// ----------------------------------------------------------------
// 20_Connecting_to_Databases.php
// ----------------------------------------------------------------

// IMPORTANT: 
// This script demonstrates how to connect to a database.
// It will not work without a running MySQL server and the correct credentials.
// You need to replace 'your_username', 'your_password', and 'your_database' with your actual database details.

$servername = "localhost"; // or your database host
$username = "your_username";
$password = "your_password";
$dbname = "your_database";

echo "<h1>Connecting to a Database</h1>";

// --- 1. MySQLi (Object-Oriented) --- 
echo "<h2>1. MySQLi (Object-Oriented)</h2>";

// Create connection
@$conn_mysqli_oo = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn_mysqli_oo->connect_error) {
    echo "Connection failed: " . $conn_mysqli_oo->connect_error . "<br>";
} else {
    echo "Connected successfully using MySQLi (Object-Oriented).<br>";
    // Close the connection
    $conn_mysqli_oo->close();
}


// --- 2. MySQLi (Procedural) --- 
echo "<h2>2. MySQLi (Procedural)</h2>";

// Create connection
@$conn_mysqli_proc = mysqli_connect($servername, $username, $password, $dbname);

// Check connection
if (!$conn_mysqli_proc) {
    echo "Connection failed: " . mysqli_connect_error() . "<br>";
} else {
    echo "Connected successfully using MySQLi (Procedural).<br>";
    // Close the connection
    mysqli_close($conn_mysqli_proc);
}


// --- 3. PDO (PHP Data Objects) --- 
echo "<h2>3. PDO (PHP Data Objects)</h2>";

try {
    $conn_pdo = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    // Set the PDO error mode to exception
    $conn_pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Connected successfully using PDO.<br>";
    // Close the connection
    $conn_pdo = null;
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage() . "<br>";
}

echo "<br><em>Note: The '@' symbol is used to suppress connection errors for this demonstration. In a real application, you should handle these errors gracefully.</em>";

?>