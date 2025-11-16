# 19 Error Handling and Exceptions

Error handling is the process of catching errors in your code and taking appropriate action. Exceptions are a more modern and flexible way to handle errors.

## Basic Error Handling with `die()`

The `die()` function is a simple way to stop script execution and display an error message.

```php
if (!file_exists("welcome.txt")) {
  die("File not found");
}
```

## Custom Error Handler

You can create a custom function to handle errors. This function must be able to handle a minimum of two parameters (error level and error message) but can accept up to five parameters.

```php
function customError($errno, $errstr) {
  echo "<b>Error:</b> [$errno] $errstr";
}

set_error_handler("customError");

echo($test);
```

## Exceptions

An exception is an object that describes an error or an unexpected behavior of a script.

### `try...catch` Block

When an exception is thrown, the code following it will not be executed. PHP will try to find a matching `catch` block.

```php
try {
  // code that can throw exceptions
} catch(Exception $e) {
  // code that runs when an exception is caught
}
```

### The `throw` Statement

The `throw` statement allows you to create a custom error.

```php
function divide($dividend, $divisor) {
  if($divisor == 0) {
    throw new Exception("Division by zero");
  }
  return $dividend / $divisor;
}
```

### `try...catch...finally` Block

The `finally` block is always executed regardless of whether an exception was thrown or not.

```php
try {
  // ...
} catch (Exception $e) {
  // ...
} finally {
  // This code is always executed
}
```

### The `Exception` Object

The `Exception` object contains information about the error.

*   `getMessage()`: Returns a string describing the error.
*   `getCode()`: Returns the exception code.
*   `getFile()`: Returns the full path of the file in which the error occurred.
*   `getLine()`: Returns the line number of the line of code which threw the exception.