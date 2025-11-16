<?php

// ----------------------------------------------------------------
// 25_Regular_Expressions.php
// ----------------------------------------------------------------

echo "<h1>Regular Expressions</h1>";

// 1. preg_match()
echo "<h2>1. preg_match()</h2>";
$str1 = "Visit W3Schools";
$pattern1 = "/w3schools/i"; // i for case-insensitive
if (preg_match($pattern1, $str1)) {
    echo "Match found in '{$str1}' for pattern '{$pattern1}'.<br>";
} else {
    echo "No match found.<br>";
}

// 2. preg_match_all()
echo "<h2>2. preg_match_all()</h2>";
$str2 = "The rain in SPAIN falls mainly on the plains.";
$pattern2 = "/ain/i";
$match_count = preg_match_all($pattern2, $str2, $matches);
echo "Found " . $match_count . " matches for '{$pattern2}' in '{$str2}'.<br>";
echo "Matches found: <pre>" . print_r($matches[0], true) . "</pre><br>";

// 3. preg_replace()
echo "<h2>3. preg_replace()</h2>";
$str3 = "Visit Microsoft!";
$pattern3 = "/microsoft/i";
$replacement = "W3Schools";
$new_str = preg_replace($pattern3, $replacement, $str3);
echo "Original string: '{$str3}'<br>";
echo "New string after replacement: '{$new_str}'<br>";

// 4. Using different delimiters
echo "<h2>4. Using different delimiters</h2>";
$url = "https://www.example.com";
// Using # as a delimiter is useful when the pattern contains slashes
$pattern4 = "#https://#";
if (preg_match($pattern4, $url)) {
    echo "URL starts with https://.<br>";
}

// 5. Common Patterns for Validation
echo "<h2>5. Common Patterns for Validation</h2>";

// Email validation
$email = "test@example.com";
$email_pattern = "/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/";
if (preg_match($email_pattern, $email)) {
    echo "'{$email}' is a valid email address.<br>";
} else {
    echo "'{$email}' is not a valid email address.<br>";
}

// US Phone Number validation (e.g., 123-456-7890)
$phone = "123-456-7890";
$phone_pattern = "/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/";
if (preg_match($phone_pattern, $phone)) {
    echo "'{$phone}' is a valid phone number.<br>";
} else {
    echo "'{$phone}' is not a valid phone number.<br>";
}

?>