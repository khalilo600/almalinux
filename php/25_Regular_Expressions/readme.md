# 25 Regular Expressions

A regular expression is a sequence of characters that forms a search pattern. When you search for data in a text, you can use this search pattern to describe what you are searching for.

A regular expression can be a single character, or a more complicated pattern.

Regular expressions can be used to perform all types of text search and text replace operations.

## Syntax

In PHP, regular expressions are strings composed of delimiters, a pattern and optional modifiers.

```php
$exp = "/w3schools/i";
```

*   `/` is the delimiter.
*   `w3schools` is the pattern that is being searched for.
*   `i` is a modifier that makes the search case-insensitive.

Delimiters can be any character that is not a letter, number, backslash or space. The most common delimiter is the forward slash (`/`), but when your pattern contains forward slashes it is convenient to choose other delimiters such as `#` or `~`.

## Regular Expression Functions

PHP provides a variety of functions that allow you to use regular expressions.

*   `preg_match()`: Returns 1 if the pattern was found in the string and 0 if not.
*   `preg_match_all()`: Returns the number of times the pattern was found in the string, which may also be 0.
*   `preg_replace()`: Returns a new string where matched patterns have been replaced with another string.

### `preg_match()`

```php
$str = "Visit W3Schools";
$pattern = "/w3schools/i";
echo preg_match($pattern, $str); // Outputs 1
```

### `preg_match_all()`

```php
$str = "The rain in SPAIN falls mainly on the plains.";
$pattern = "/ain/i";
echo preg_match_all($pattern, $str); // Outputs 4
```

### `preg_replace()`

```php
$str = "Visit Microsoft!";
$pattern = "/microsoft/i";
echo preg_replace($pattern, "W3Schools", $str); // Outputs "Visit W3Schools!"
```

## Regular Expression Modifiers

Modifiers can change how a search is performed.

*   `i`: Performs a case-insensitive search.
*   `m`: Performs a multiline search (patterns that search for the beginning or end of a string will match the beginning or end of each line).
*   `u`: Enables correct matching of UTF-8 encoded patterns.

## Common Patterns

*   `[abc]`: Find one character from the options between the brackets.
*   `[^abc]`: Find any character NOT between the brackets.
*   `[0-9]`: Find one character from the range 0 to 9.
*   `^`: Asserts position at start of the string.
*   `$`: Asserts position at the end of the string.
*   `\d`: Find a digit.
*   `\s`: Find a whitespace character.
*   `\b`: Find a match at the beginning or end of a word.
*   `+`: Matches the preceding element one or more times.
*   `*`: Matches the preceding element zero or more times.
*   `?`: Matches the preceding element zero or one time.