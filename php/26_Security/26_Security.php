<?php

// ----------------------------------------------------------------
// 26_Security.php
// ----------------------------------------------------------------

session_start(); // Needed for CSRF and other session-based security

echo "<h1>PHP Security Best Practices</h1>";

// --- 1. Cross-Site Scripting (XSS) Prevention ---
echo "<h2>1. Cross-Site Scripting (XSS) Prevention</h2>";

// Imagine this comes from user input, e.g., $_GET['name']
$malicious_input = "<script>alert('XSS Attack!');</script>";

echo "Without escaping (DANGEROUS): " . $malicious_input . "<br>";
echo "With htmlspecialchars() (SAFE): " . htmlspecialchars($malicious_input) . "<br>";


// --- 2. SQL Injection Prevention ---
echo "<h2>2. SQL Injection Prevention</h2>";
echo "<p>SQL Injection is prevented by using <strong>prepared statements</strong>. The example below is conceptual as it requires a database connection.</p>";
echo "<pre><code>" . htmlspecialchars("
// VULNERABLE CODE (DO NOT USE):
$username = $_POST['username']; // e.g., ' OR 1=1 --
$sql = "SELECT * FROM users WHERE username = '". $username . "'";

// CORRECT CODE (using PDO prepared statements):
// Assuming $conn is a PDO connection object
// $stmt = $conn->prepare("SELECT * FROM users WHERE username = :username");
// $stmt->execute(['username' => $_POST['username']]);
// $user = $stmt->fetch();
") . "</code></pre>";


// --- 3. Cross-Site Request Forgery (CSRF) Prevention ---
echo "<h2>3. Cross-Site Request Forgery (CSRF) Prevention</h2>";

// 1. Generate and store a token in the session when displaying a form
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrf_token = $_SESSION['csrf_token'];

// 2. On form submission, validate the token
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['csrf_token'])) {
    if (hash_equals($_SESSION['csrf_token'], $_POST['csrf_token'])) {
        echo "<p style='color:green;'>CSRF token is valid. Processing form...</p>";
    } else {
        echo "<p style='color:red;'>CSRF token is invalid! Aborting.</p>";
    }
}

echo <<<HTML
<p>A hidden token is generated and added to the form. When submitted, the server checks if the submitted token matches the one in the session.</p>
<form method="post" action="">
    <label for="username">Username:</label>
    <input type="text" id="username" name="username" value="testuser">
    <input type="hidden" name="csrf_token" value="{$csrf_token}">
    <button type="submit">Submit</button>
</form>
HTML;


// --- 4. Password Hashing ---
echo "<h2>4. Password Hashing</h2>";
$password = 'my-secret-password123';

// Hashing the password
// PASSWORD_DEFAULT uses the best available algorithm (currently bcrypt)
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

echo "Original Password: " . htmlspecialchars($password) . "<br>";
echo "Hashed Password: " . htmlspecialchars($hashed_password) . "<br>";

// Verifying the password
echo "<p>Verifying 'my-secret-password123' against the hash...</p>";
if (password_verify('my-secret-password123', $hashed_password)) {
    echo "<p style='color:green;'>Password is valid!</p>";
} else {
    echo "<p style='color:red;'>Invalid password.</p>";
}

echo "<p>Verifying 'wrong-password' against the hash...</p>";
if (password_verify('wrong-password', $hashed_password)) {
    echo "<p style='color:green;'>Password is valid!</p>";
} else {
    echo "<p style='color:red;'>Invalid password.</p>";
}

?>