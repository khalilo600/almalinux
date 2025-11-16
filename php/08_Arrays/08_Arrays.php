<?php

// ----------------------------------------------------------------
// 08_Arrays.php
// ----------------------------------------------------------------

echo "<h1>Arrays</h1>";

// 1. Indexed arrays
echo "<h2>1. Indexed arrays</h2>";
$cars = ["Volvo", "BMW", "Toyota"];
$cars[1] = "Ford"; // Change an element
$cars[] = "Mazda"; // Add an element to the end

echo "I like " . $cars[0] . ", " . $cars[1] . ", " . $cars[2] . " and " . $cars[3] . ".<br>";
echo "Number of cars: " . count($cars) . "<br>";

// 2. Associative arrays
echo "<h2>2. Associative arrays</h2>";
$age = ["Peter" => 35, "Ben" => 37, "Joe" => 43];
$age["Ben"] = 38; // Change a value
$age["Chris"] = 40; // Add a new element

echo "Peter is " . $age['Peter'] . " years old.<br>";

// Looping through an associative array
foreach ($age as $name => $age_value) {
    echo "$name is $age_value years old.<br>";
}

// 3. Multidimensional arrays
echo "<h2>3. Multidimensional arrays</h2>";
$cars_stock = [
    ["Volvo", 22, 18],
    ["BMW", 15, 13],
    ["Saab", 5, 2],
    ["Land Rover", 17, 15]
];

echo $cars_stock[0][0] . ": In stock: " . $cars_stock[0][1] . ", sold: " . $cars_stock[0][2] . ".<br>";
echo $cars_stock[1][0] . ": In stock: " . $cars_stock[1][1] . ", sold: " . $cars_stock[1][2] . ".<br>";

// 4. Array Functions
echo "<h2>4. Array Functions</h2>";
$numbers = [4, 2, 8, 6];
sort($numbers);
echo "Sorted numbers: ";
print_r($numbers);
echo "<br>";

$age = ["Peter" => 35, "Ben" => 37, "Joe" => 43];
ksort($age);
echo "Associative array sorted by key: ";
print_r($age);
echo "<br>";

asort($age);
echo "Associative array sorted by value: ";
print_r($age);
echo "<br>";

?>