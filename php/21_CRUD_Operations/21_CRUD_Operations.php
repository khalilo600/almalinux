<?php

// ----------------------------------------------------------------
// 21_CRUD_Operations.php
// ----------------------------------------------------------------

// IMPORTANT:
// This script demonstrates CRUD operations.
// It requires a database connection and a table named 'MyGuests'.
// You should run a query like this in your database first:
/*
CREATE TABLE MyGuests (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(30) NOT NULL,
    lastname VARCHAR(30) NOT NULL,
    email VARCHAR(50),
    reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
*/

echo "<h1>CRUD Operations</h1>";

$servername = "localhost";
$username = "your_username";
$password = "your_password";
$dbname = "your_database";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Connected successfully.<br><hr>";

    // --- CREATE (INSERT) ---
    echo "<h2>CREATE (INSERT)</h2>";
    $stmt = $conn->prepare("INSERT INTO MyGuests (firstname, lastname, email) VALUES (:firstname, :lastname, :email)");
    $stmt->bindParam(':firstname', $firstname);
    $stmt->bindParam(':lastname', $lastname);
    $stmt->bindParam(':email', $email);

    $firstname = "John";
    $lastname = "Doe";
    $email = "john.doe@example.com";
    $stmt->execute();
    $last_id = $conn->lastInsertId();
    echo "New record created successfully. Last inserted ID is: " . $last_id . "<br>";

    // --- READ (SELECT) ---
    echo "<h2>READ (SELECT)</h2>";
    $stmt = $conn->prepare("SELECT id, firstname, lastname FROM MyGuests");
    $stmt->execute();
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach($results as $row) {
        echo "id: {$row['id']} - Name: {$row['firstname']} {$row['lastname']}<br>";
    }

    // --- UPDATE ---
    echo "<h2>UPDATE</h2>";
    $stmt = $conn->prepare("UPDATE MyGuests SET lastname=:newlastname WHERE id=:id");
    $new_lastname = "Smith";
    $stmt->bindParam(':newlastname', $new_lastname);
    $stmt->bindParam(':id', $last_id);
    $stmt->execute();
    echo "Record with ID {$last_id} updated.<br>";

    // Read again to show the update
    $stmt = $conn->prepare("SELECT id, firstname, lastname FROM MyGuests WHERE id=:id");
    $stmt->bindParam(':id', $last_id);
    $stmt->execute();
    $updated_row = $stmt->fetch(PDO::FETCH_ASSOC);
    echo "Updated Name: {$updated_row['firstname']} {$updated_row['lastname']}<br>";

    // --- DELETE ---
    echo "<h2>DELETE</h2>";
    $stmt = $conn->prepare("DELETE FROM MyGuests WHERE id=:id");
    $stmt->bindParam(':id', $last_id);
    $stmt->execute();
    echo "Record with ID {$last_id} deleted.<br>";

} catch(PDOException $e) {
    echo "<hr>Error: " . $e->getMessage() . "<br>";
    echo "<br><em>Please ensure you have a database configured with the correct credentials and the 'MyGuests' table created.</em>";
}

$conn = null;
?>