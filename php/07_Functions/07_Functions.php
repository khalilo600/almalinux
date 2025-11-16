<?php
declare(strict_types=1); // Enable strict types

// ----------------------------------------------------------------
// 07_Functions.php
// ----------------------------------------------------------------

echo "<h1>Functions</h1>";

// 1. Simple function
echo "<h2>1. Simple function</h2>";
function sayHello() {
    echo "Hello, World!<br>";
}

sayHello(); // Calling the function

// 2. Function with arguments
echo "<h2>2. Function with arguments</h2>";
function greetUser($name) {
    echo "Hello, $name!<br>";
}

greetUser("John");
greetUser("Jane");

// 3. Function with a default argument value
echo "<h2>3. Function with a default argument value</h2>";
function setHeight($minheight = 50) {
    echo "The height is : $minheight <br>";
}

setHeight(350);
setHeight(); // will use the default value of 50

// 4. Function that returns a value
echo "<h2>4. Function that returns a value</h2>";
function sum($x, $y) {
    return $x + $y;
}

$result = sum(5, 10);
echo "5 + 10 = $result <br>";
echo "3 + 4 = " . sum(3, 4) . "<br>";

// 5. Function with type declarations (PHP 7+)
echo "<h2>5. Function with type declarations</h2>";
function addNumbers(int $a, int $b) : int {
    return $a + $b;
}

echo "addNumbers(5, 10) = " . addNumbers(5, 10) . "<br>";
// addNumbers(5, "5 days"); // this would cause a fatal error in strict mode

// 6. Anonymous Functions (Closures)
echo "<h2>6. Anonymous Functions (Closures)</h2>";
$sayGoodbye = function($name) {
    echo "Goodbye, $name!<br>";
};

$sayGoodbye("John");

// 7. Arrow Functions (PHP 7.4+)
echo "<h2>7. Arrow Functions</h2>";
$multiply = fn($a, $b) => $a * $b;

echo "multiply(5, 3) = " . $multiply(5, 3) . "<br>";

?>