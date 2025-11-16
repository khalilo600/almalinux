# 08 Arrays

An array is a special variable, which can hold more than one value at a time.

## Types of Arrays

PHP has three types of arrays:

*   **Indexed arrays:** Arrays with a numeric index.
*   **Associative arrays:** Arrays with named keys.
*   **Multidimensional arrays:** Arrays containing one or more arrays.

## Indexed Arrays

Indexed arrays store elements with a numeric index, starting from 0.

```php
$cars = ["Volvo", "BMW", "Toyota"];
echo "I like " . $cars[0] . ", " . $cars[1] . " and " . $cars[2] . ".";
```

## Associative Arrays

Associative arrays use named keys that you assign to them.

```php
$age = ["Peter" => 35, "Ben" => 37, "Joe" => 43];
echo "Peter is " . $age['Peter'] . " years old.";
```

## Multidimensional Arrays

A multidimensional array is an array containing one or more arrays.

```php
$cars = [
  ["Volvo", 22, 18],
  ["BMW", 15, 13],
  ["Saab", 5, 2],
  ["Land Rover", 17, 15]
];

echo $cars[0][0] . ": In stock: " . $cars[0][1] . ", sold: " . $cars[0][2] . ".<br>";
```

## Array Functions

PHP has a rich set of built-in functions to work with arrays.

*   `count()`: Get the length of an array.
*   `sort()`: Sort an indexed array in ascending order.
*   `rsort()`: Sort an indexed array in descending order.
*   `asort()`: Sort an associative array in ascending order, according to the value.
*   `ksort()`: Sort an associative array in ascending order, according to the key.
*   `arsort()`: Sort an associative array in descending order, according to the value.
*   `krsort()`: Sort an associative array in descending order, according to the key.