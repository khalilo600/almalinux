<?php

// ----------------------------------------------------------------
// 06_Loops.php
// ----------------------------------------------------------------

echo "<h1>Loops</h1>";

// 1. while loop
echo "<h2>1. while loop</h2>";
$i = 1;
while ($i <= 5) {
    echo "The number is $i <br>";
    $i++;
}

// 2. do...while loop
echo "<h2>2. do...while loop</h2>";
$j = 1;
do {
    echo "The number is $j <br>";
    $j++;
} while ($j <= 5);

// 3. for loop
echo "<h2>3. for loop</h2>";
for ($k = 1; $k <= 5; $k++) {
    echo "The number is $k <br>";
}

// 4. foreach loop
echo "<h2>4. foreach loop</h2>";
$colors = ["red", "green", "blue"];
foreach ($colors as $color) {
    echo "Color: $color <br>";
}

// foreach with key and value
echo "<h3>foreach with key and value</h3>";
$age = ["Peter" => 35, "Ben" => 37, "Joe" => 43];
foreach ($age as $name => $age_value) {
    echo "$name is $age_value years old.<br>";
}

// 5. break and continue
echo "<h2>5. break and continue</h2>";

echo "<h3>break</h3>";
for ($x = 0; $x < 10; $x++) {
    if ($x == 4) {
        break; // Stop the loop when $x is 4
    }
    echo "The number is $x <br>";
}

echo "<h3>continue</h3>";
for ($y = 0; $y < 10; $y++) {
    if ($y == 4) {
        continue; // Skip the iteration when $y is 4
    }
    echo "The number is $y <br>";
}

?>