# 03 Variables and Data Types

Variables are "containers" for storing information. In PHP, a variable starts with the `$` sign, followed by the name of the variable.

## Creating (Declaring) PHP Variables

```php
<?php
$txt = "Hello world!";
$x = 5;
$y = 10.5;
?>
```

PHP has no command for declaring a variable. A variable is created the moment you first assign a value to it.

## PHP Data Types

PHP supports the following data types:

*   **String:** A sequence of characters.
*   **Integer:** A non-decimal number.
*   **Float (or Double):** A number with a decimal point.
*   **Boolean:** Represents two possible states: `TRUE` or `FALSE`.
*   **Array:** Stores multiple values in one single variable.
*   **Object:** An instance of a class.
*   **NULL:** A special data type which can have only one value: `NULL`.
*   **Resource:** A special variable, holding a reference to an external resource (like a database connection).

## Variable Typing

PHP is a loosely typed language. This means that you do not need to declare the data type of a variable in advance. PHP automatically converts the variable to the correct data type, depending on its value.

## Getting the Type

The `gettype()` function can be used to get the type of a variable.

```php
<?php
$x = 5;
echo gettype($x); // Outputs: integer
?>
```

## Type Casting

You can also change the data type of a variable by type casting.

```php
<?php
$a = 5;          // integer
$b = (string) $a; // $b is now the string "5"
?>
```