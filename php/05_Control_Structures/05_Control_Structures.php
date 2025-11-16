<?php

// ----------------------------------------------------------------
// 05_Control_Structures.php
// ----------------------------------------------------------------

echo "<h1>Control Structures</h1>";

// 1. if, elseif, else
echo "<h2>1. if, elseif, else</h2>";
$score = 85;
echo "Score: $score <br>";

if ($score >= 90) {
    echo "Grade: A<br>";
} elseif ($score >= 80) {
    echo "Grade: B<br>";
} elseif ($score >= 70) {
    echo "Grade: C<br>
} elseif ($score >= 60) {
    echo "Grade: D<br>";
} else {
    echo "Grade: F<br>";
}

// 2. switch
echo "<h2>2. switch</h2>";
$favorite_color = "red";
echo "Favorite color: $favorite_color <br>";

switch ($favorite_color) {
    case "red":
        echo "Your favorite color is red!<br>";
        break;
    case "blue":
        echo "Your favorite color is blue!<br>";
        break;
    case "green":
        echo "Your favorite color is green!<br>";
        break;
    default:
        echo "Your favorite color is neither red, blue, nor green!<br>";
}

// 3. Ternary Operator
// A shorthand for the if/else statement.
echo "<h2>3. Ternary Operator</h2>";
$age = 20;
echo "Age: $age <br>";
$is_adult = ($age >= 18) ? "Is an adult" : "Is not an adult";
echo $is_adult . "<br>";

// 4. Null Coalescing Operator (PHP 7+)
// Returns the first operand if it exists and is not NULL; otherwise it returns the second operand.
echo "<h2>4. Null Coalescing Operator</h2>";
$user = null;
$greeting = "Hello, " . ($user ?? "Guest") . "!";
echo $greeting . "<br>";

$user = "John";
$greeting = "Hello, " . ($user ?? "Guest") . "!";
echo $greeting . "<br>";

?>