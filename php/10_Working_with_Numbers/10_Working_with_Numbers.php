<?php

// ----------------------------------------------------------------
// 10_Working_with_Numbers.php
// ----------------------------------------------------------------

echo "<h1>Working with Numbers</h1>";

// 1. Number Types
echo "<h2>1. Number Types</h2>";
$int_var = 123;
$float_var = 12.3;

echo "is_int($int_var): ";
var_dump(is_int($int_var));
echo "<br>";

echo "is_float($float_var): ";
var_dump(is_float($float_var));
echo "<br>";

// 2. is_numeric()
echo "<h2>2. is_numeric()</h2>";
$numeric_string = "123";
$non_numeric_string = "hello";

echo "is_numeric($numeric_string): ";
var_dump(is_numeric($numeric_string));
echo "<br>";

echo "is_numeric($non_numeric_string): ";
var_dump(is_numeric($non_numeric_string));
echo "<br>";

// 3. Rounding
echo "<h2>3. Rounding</h2>";
$float_num = 3.14159;
echo "Original float: $float_num <br>";
echo "round($float_num): " . round($float_num) . "<br>";
echo "round($float_num, 2): " . round($float_num, 2) . "<br>";
echo "ceil(3.2): " . ceil(3.2) . "<br>";
echo "floor(3.8): " . floor(3.8) . "<br>";

// 4. Random Numbers
echo "<h2>4. Random Numbers</h2>";
echo "rand(): " . rand() . "<br>";
echo "rand(1, 10): " . rand(1, 10) . "<br>";

// 5. Min and Max
echo "<h2>5. Min and Max</h2>";
echo "min(2, 5, 1, 9): " . min(2, 5, 1, 9) . "<br>";
echo "max(2, 5, 1, 9): " . max(2, 5, 1, 9) . "<br>";

// 6. Absolute Value
echo "<h2>6. Absolute Value</h2>";
echo "abs(-10): " . abs(-10) . "<br>";

// 7. Number Formatting
echo "<h2>7. Number Formatting</h2>";
$large_number = 1234567.89;
echo "Original number: $large_number <br>";
echo "number_format($large_number): " . number_format($large_number) . "<br>";
echo "number_format($large_number, 2, ',', '.'): " . number_format($large_number, 2, ',', '.') . "<br>";

// 8. Type Casting
echo "<h2>8. Type Casting</h2>";
$string_num = "123.45";
$int_cast = (int)$string_num;
echo "(int)'$string_num': $int_cast <br>";

$float_num = 987.65;
$int_cast_2 = (int)$float_num;
echo "(int)$float_num: $int_cast_2 <br>";

?>