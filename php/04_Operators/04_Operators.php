<?php

// ----------------------------------------------------------------
// 04_Operators.php
// ----------------------------------------------------------------

echo "<h1>PHP Operators</h1>";

// 1. Arithmetic Operators
echo "<h2>1. Arithmetic Operators</h2>";
$x = 10;
$y = 3;

echo "$x + $y = " . ($x + $y) . "<br>";
echo "$x - $y = " . ($x - $y) . "<br>";
echo "$x * $y = " . ($x * $y) . "<br>";
echo "$x / $y = " . ($x / $y) . "<br>";
echo "$x % $y = " . ($x % $y) . " (Modulus - remainder of division)<br>";
echo "$x ** $y = " . ($x ** $y) . " (Exponentiation)<br>";

// 2. Assignment Operators
echo "<h2>2. Assignment Operators</h2>";
$a = 20;
$a += 5; // $a is now 25
echo "a += 5 -> a is now: $a <br>";

$b = 10;
$b -= 3; // $b is now 7
echo "b -= 3 -> b is now: $b <br>";

// 3. Comparison Operators
echo "<h2>3. Comparison Operators</h2>";
$val1 = 10;
$val2 = "10";

echo '$val1 = 10; $val2 = "10";<br>';
echo '$val1 == $val2: ';
var_dump($val1 == $val2); // true, because values are equal
echo "<br>";

echo '$val1 === $val2: ';
var_dump($val1 === $val2); // false, because types are not equal (integer vs string)
echo "<br>";

echo '$val1 != $val2: ';
var_dump($val1 != $val2); // false
echo "<br>";

echo '$val1 !== $val2: ';
var_dump($val1 !== $val2); // true
echo "<br>";

// Spaceship operator (PHP 7+)
// Returns -1 if left is less than right, 0 if equal, 1 if greater
$i = 5;
$j = 10;
echo "$i <=> $j: " . ($i <=> $j) . "<br>"; // -1
echo "$j <=> $i: " . ($j <=> $i) . "<br>"; // 1
echo "$i <=> $i: " . ($i <=> $i) . "<br>"; // 0

// 4. Increment/Decrement Operators
echo "<h2>4. Increment/Decrement Operators</h2>";
$c = 5;
echo "Original c: $c <br>";
echo "Post-increment (c++): " . $c++ . " (c is now $c)<br>";
echo "Pre-increment (++c): " . ++$c . " (c is now $c)<br>";
echo "Post-decrement (c--): " . $c-- . " (c is now $c)<br>";
echo "Pre-decrement (--c): " . --$c . " (c is now $c)<br>";

// 5. Logical Operators
echo "<h2>5. Logical Operators</h2>";
$p = true;
$q = false;

echo '$p = true; $q = false;<br>';
echo '$p and $q: ';
var_dump($p and $q); // false
echo "<br>";

echo '$p or $q: ';
var_dump($p or $q); // true
echo "<br>";

echo '$p && $q: ';
var_dump($p && $q); // false
echo "<br>";

echo '$p || $q: ';
var_dump($p || $q); // true
echo "<br>";

echo '!$p: ';
var_dump(!$p); // false
echo "<br>";

// 6. String Operators
echo "<h2>6. String Operators</h2>";
$txt1 = "Hello";
$txt2 = " World!";
$greeting = $txt1 . $txt2;
echo "Concatenation: " . $greeting . "<br>";

$txt1 .= $txt2;
echo "Concatenation assignment: " . $txt1 . "<br>";

?>