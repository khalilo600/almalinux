<?php

// ----------------------------------------------------------------
// 09_Working_with_Strings.php
// ----------------------------------------------------------------

echo "<h1>Working with Strings</h1>";

$my_string = "  Hello, World! This is a test string.  ";
echo "Original String: '{$my_string}'<br><br>";

// 1. String Length
echo "<h2>1. String Length</h2>";
echo "strlen(): " . strlen($my_string) . "<br>";

// 2. Word Count
echo "<h2>2. Word Count</h2>";
echo "str_word_count(): " . str_word_count($my_string) . "<br>";

// 3. String Reverse
echo "<h2>3. String Reverse</h2>";
echo "strrev(): " . strrev(trim($my_string)) . "<br>";

// 4. Find Position
echo "<h2>4. Find Position</h2>";
$find = "World";
$pos = strpos($my_string, $find);
echo "strpos() for '{$find}': " . $pos . "<br>";

// 5. Replace
echo "<h2>5. Replace</h2>";
$replaced_string = str_replace("World", "PHP", $my_string);
echo "str_replace('World', 'PHP'): " . $replaced_string . "<br>";

// 6. Case Conversion
echo "<h2>6. Case Conversion</h2>";
echo "strtoupper(): " . strtoupper($my_string) . "<br>";
echo "strtolower(): " . strtolower($my_string) . "<br>";
echo "ucfirst(): " . ucfirst(trim($my_string)) . "<br>";
echo "ucwords(): " . ucwords(trim($my_string)) . "<br>";

// 7. Trim Whitespace
echo "<h2>7. Trim Whitespace</h2>";
echo "trim(): '" . trim($my_string) . "'<br>";
echo "ltrim(): '" . ltrim($my_string) . "'<br>";
echo "rtrim(): '" . rtrim($my_string) . "'<br>";

// 8. Substring
echo "<h2>8. Substring</h2>";
$substring = substr(trim($my_string), 7, 5);
echo "substr(..., 7, 5): " . $substring . "<br>";

// 9. String Interpolation
echo "<h2>9. String Interpolation</h2>";
$name = "John";
echo "Using double quotes: Hello, $name!<br>";
echo 'Using single quotes: Hello, $name!<br>';

?>