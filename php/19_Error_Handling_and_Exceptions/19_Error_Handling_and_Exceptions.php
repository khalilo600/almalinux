<?php

// ----------------------------------------------------------------
// 19_Error_Handling_and_Exceptions.php
// ----------------------------------------------------------------

echo "<h1>Error Handling and Exceptions</h1>";

// 1. Basic Error Handling with die()
echo "<h2>1. Basic Error Handling with die()</h2>";
/*
if (!file_exists("non_existent_file.txt")) {
    die("File not found. Script execution has stopped.");
}
*/
echo "The die() example is commented out to allow the rest of the script to run.<br>";

// 2. Exceptions
echo "<h2>2. Exceptions</h2>";

function divide($dividend, $divisor) {
    if ($divisor == 0) {
        // Throw an exception if the divisor is zero
        throw new Exception("Division by zero is not allowed.");
    }
    return $dividend / $divisor;
}

// 3. try...catch block
echo "<h3>3. try...catch block</h3>";
try {
    echo "10 / 2 = " . divide(10, 2) . "<br>";
    echo "5 / 0 = ";
    echo divide(5, 0); // This will throw an exception
    echo "This line will not be executed.<br>";
} catch (Exception $e) {
    // Catch the exception and display an error message
    echo "Caught exception: " . $e->getMessage() . "<br>";
}

echo "Script continues after the try...catch block.<br>";

// 4. try...catch...finally block
echo "<h3>4. try...catch...finally block</h3>";
try {
    echo "Trying to divide 10 by 2...<br>";
    $result = divide(10, 2);
    echo "Result: $result <br>";
} catch (Exception $e) {
    echo "Caught exception: " . $e->getMessage() . "<br>";
} finally {
    echo "This 'finally' block is always executed.<br>";
}

try {
    echo "<br>Trying to divide 10 by 0...<br>";
    $result = divide(10, 0);
    echo "Result: $result <br>";
} catch (Exception $e) {
    echo "Caught exception: " . $e->getMessage() . "<br>
} finally {
    echo "This 'finally' block is also always executed.<br>";
}

// 5. Custom Exception Handler
echo "<h2>5. Custom Exception Handler</h2>";

class MyCustomException extends Exception {}

try {
    $age = 15;
    if ($age < 18) {
        throw new MyCustomException("User must be 18 or older.");
    }
} catch (MyCustomException $e) {
    echo "Custom Exception Caught: " . $e->getMessage() . "<br>";
    echo "Error in file: " . $e->getFile() . " on line " . $e->getLine() . "<br>";
}

?>