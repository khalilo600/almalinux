# 09 Working with Strings

A string is a sequence of characters. PHP provides a rich set of built-in functions to manipulate strings.

## String Concatenation

The `.` operator is used to concatenate strings.

```php
$firstName = "John";
$lastName = "Doe";
$fullName = $firstName . " " . $lastName;
```

## String Length

The `strlen()` function returns the length of a string.

```php
$txt = "Hello World!";
echo strlen($txt); // Outputs 12
```

## Common String Functions

*   `str_word_count()`: Count the number of words in a string.
*   `strrev()`: Reverse a string.
*   `strpos()`: Search for a specific text within a string. Returns the character position of the first match. If no match is found, it will return `FALSE`.
*   `str_replace()`: Replace some characters with some other characters in a string.
*   `strtoupper()`: Convert a string to uppercase.
*   `strtolower()`: Convert a string to lowercase.
*   `ucfirst()`: Convert the first character of a string to uppercase.
*   `lcfirst()`: Convert the first character of a string to lowercase.
*   `ucwords()`: Convert the first character of each word in a string to uppercase.
*   `trim()`: Remove whitespace from both sides of a string.
*   `substr()`: Return a part of a string.

## String Interpolation

When using double quotes (`"`), variables inside the string are evaluated.

```php
$name = "John";
echo "Hello, $name!"; // Outputs: Hello, John!
```

When using single quotes (`'`), the string is treated as a literal.

```php
$name = "John";
echo 'Hello, $name!'; // Outputs: Hello, $name!
```