<?php

// ----------------------------------------------------------------
// 24_Date_and_Time.php
// ----------------------------------------------------------------

echo "<h1>Date and Time</h1>";

// Set the default timezone to avoid warnings
date_default_timezone_set('America/New_York');

// 1. The date() function
echo "<h2>1. The date() function</h2>";
echo "Today is " . date("Y/m/d") . "<br>";
echo "Today is " . date("Y.m.d") . "<br>";
echo "Today is " . date("l") . "<br>"; // l (lowercase 'L') for day of the week

// 2. Get the current time
echo "<h2>2. Get the current time</h2>";
echo "The time is " . date("h:i:sa") . "<br>";

// 3. The time() function (Unix Timestamp)
echo "<h2>3. The time() function (Unix Timestamp)</h2>";
$timestamp = time();
echo "Current timestamp: " . $timestamp . "<br>";
echo "Formatted timestamp: " . date("Y-m-d H:i:s", $timestamp) . "<br>";

// 4. The strtotime() function
echo "<h2>4. The strtotime() function</h2>";
$d1 = strtotime("tomorrow");
echo "strtotime('tomorrow'): " . date("Y-m-d h:i:sa", $d1) . "<br>";

$d2 = strtotime("next Saturday");
echo "strtotime('next Saturday'): " . date("Y-m-d h:i:sa", $d2) . "<br>";

$d3 = strtotime("+3 Months");
echo "strtotime('+3 Months'): " . date("Y-m-d h:i:sa", $d3) . "<br>";

// 5. The DateTime Object (Object-Oriented way)
echo "<h2>5. The DateTime Object</h2>";
$date = new DateTime();
echo "Current DateTime: " . $date->format('Y-m-d H:i:s') . "<br>";

// Modify the date
$date->modify('+1 day');
echo "After modifying (+1 day): " . $date->format('Y-m-d H:i:s') . "<br>";

// Set a specific date
$birthday = new DateTime('1990-01-15');
echo "Birthday: " . $birthday->format('F j, Y') . "<br>";

// Date difference
$today = new DateTime();
$interval = $today->diff($birthday);
echo "Difference between today and birthday: " . $interval->y . " years, " . $interval->m . " months, " . $interval->d . " days.<br>";

?>