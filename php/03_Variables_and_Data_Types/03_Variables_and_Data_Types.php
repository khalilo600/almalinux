<?php

// ----------------------------------------------------------------
// 03_Variables_and_Data_Types.php
// ----------------------------------------------------------------

// 1. Variable Declaration and Assignment
// A variable is created when you first assign a value to it.
// Variable names must start with a letter or an underscore.
$myFirstVariable = "Hello, PHP!";
echo $myFirstVariable;
echo "<br>";

$another_variable = "This is another variable.";
echo $another_variable;
echo "<br>";

// 2. Data Types
// PHP is a loosely typed language, so you don't need to declare the data type.

// String
$string_var = "This is a string.";
echo gettype($string_var) . ": " . $string_var . "<br>";

// Integer
$integer_var = 123;
echo gettype($integer_var) . ": " . $integer_var . "<br>";

// Float (or Double)
$float_var = 3.14;
echo gettype($float_var) . ": " . $float_var . "<br>";

// Boolean
$boolean_var = true;
echo gettype($boolean_var) . ": " . ($boolean_var ? 'true' : 'false') . "<br>";

// Array
$array_var = [1, "two", 3.0];
echo gettype($array_var) . ": ";
print_r($array_var); // print_r is useful for printing arrays
echo "<br>";

// NULL
$null_var = NULL;
echo gettype($null_var) . ": " . $null_var . "<br>";

// 3. Type Juggling (Automatic Type Conversion)
// PHP will automatically convert types when you perform operations.
$number_string = "5";
$result = $number_string + 10; // The string "5" is converted to an integer
echo "Result of '5' + 10 is: " . $result . " (type: " . gettype($result) . ")<br>";

// 4. Type Casting
// You can also explicitly cast a variable to a different type.
$original_float = 12.8;
$casted_to_int = (int) $original_float;
echo "Original float: " . $original_float . "<br>";
echo "Casted to integer: " . $casted_to_int . " (type: " . gettype($casted_to_int) . ")<br>";

$original_int = 100;
$casted_to_string = (string) $original_int;
echo "Original integer: " . $original_int . "<br>";
echo "Casted to string: '" . $casted_to_string . "' (type: " . gettype($casted_to_string) . ")<br>";

?>