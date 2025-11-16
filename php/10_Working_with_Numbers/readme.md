# 10 Working with Numbers

PHP has a set of functions to work with numbers.

## Number Types

PHP has two main number types:

*   **Integers:** Whole numbers, without a decimal point.
*   **Floats (or Doubles):** Numbers with a decimal point.

## Number Functions

*   `is_int()` / `is_float()`: Check if a variable is an integer or a float.
*   `is_numeric()`: Check if a variable is a number or a numeric string.
*   `round()`: Rounds a floating-point number.
*   `ceil()`: Rounds a number up to the nearest integer.
*   `floor()`: Rounds a number down to the nearest integer.
*   `rand()`: Generate a random integer.
*   `min()` / `max()`: Find the lowest or highest value in a list of arguments or an array.
*   `abs()`: Returns the absolute (positive) value of a number.
*   `number_format()`: Format a number with grouped thousands.

## Type Casting

You can cast strings and floats to integers:

```php
// Cast float to int
$x = 23465.768;
$int_cast = (int)$x;
// $int_cast is 23465

// Cast string to int
$x = "23465.768";
$int_cast = (int)$x;
// $int_cast is 23465
```