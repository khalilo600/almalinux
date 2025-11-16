<?php

// ----------------------------------------------------------------
// 23_Working_with_JSON.php
// ----------------------------------------------------------------

echo "<h1>Working with JSON</h1>";

// 1. Encoding a PHP associative array to JSON
echo "<h2>1. Encoding a PHP associative array to JSON</h2>";
$age = array("Peter" => 35, "Ben" => 37, "Joe" => 43);

$json_string = json_encode($age);

echo "PHP Array: <pre>" . print_r($age, true) . "</pre>";
echo "JSON String: " . $json_string . "<br>";

// 2. Encoding a PHP object to JSON
echo "<h2>2. Encoding a PHP object to JSON</h2>";
class Person {
    public $name;
    public $age;
}

$p1 = new Person();
$p1->name = "John";
$p1->age = 30;

$json_object_string = json_encode($p1);

echo "PHP Object: <pre>" . print_r($p1, true) . "</pre>";
echo "JSON String from Object: " . $json_object_string . "<br>";

// 3. Decoding a JSON string to a PHP object
echo "<h2>3. Decoding a JSON string to a PHP object</h2>";
$json_to_decode = '{"Alice":25,"Bob":28,"Charlie":22}';
$decoded_object = json_decode($json_to_decode);

echo "Original JSON String: " . $json_to_decode . "<br>";
echo "Decoded PHP Object: <pre>" . print_r($decoded_object, true) . "</pre>";
echo "Accessing a value: $decoded_object->Bob = " . $decoded_object->Bob . "<br>";

// 4. Decoding a JSON string to a PHP associative array
echo "<h2>4. Decoding a JSON string to a PHP associative array</h2>";
$decoded_array = json_decode($json_to_decode, true); // The second argument `true` creates an array

echo "Decoded PHP Array: <pre>" . print_r($decoded_array, true) . "</pre>";
echo "Accessing a value: $decoded_array[\"Alice\"] = " . $decoded_array['Alice'] . "<br>";

// 5. Looping through decoded data
echo "<h2>5. Looping through decoded data</h2>";

echo "<h3>Looping through the object:</h3>";
foreach ($decoded_object as $key => $value) {
    echo "$key is $value years old.<br>";
}

echo "<h3>Looping through the array:</h3>";
foreach ($decoded_array as $key => $value) {
    echo "$key is $value years old.<br>";
}

?>