# 07 Functions

A function is a block of statements that can be used repeatedly in a program. A function will not execute automatically when a page loads. A function will be executed by a call to the function.

## Creating a Function

A user-defined function declaration starts with the word `function`:

```php
function functionName() {
  // code to be executed
}
```

## Function Arguments

Information can be passed to functions through arguments. An argument is just like a variable.

```php
function familyName($fname) {
  echo "$fname Refsnes.<br>";
}

familyName("Jani");
familyName("Hege");
```

## Default Argument Value

You can specify a default value for an argument.

```php
function setHeight($minheight = 50) {
  echo "The height is : $minheight <br>";
}

setHeight(350);
setHeight(); // will use the default value of 50
```

## Returning Values

To let a function return a value, use the `return` statement:

```php
function sum($x, $y) {
  $z = $x + $y;
  return $z;
}

echo "5 + 10 = " . sum(5, 10) . "<br>";
```

## Type Declarations

In PHP 7, type declarations were added. This gives us an option to specify the expected data type for function arguments and for the return value.

```php
declare(strict_types=1);
function addNumbers(int $a, int $b) : int {
  return $a + $b;
}
// addNumbers(5, "5 days"); // this would cause a fatal error
```