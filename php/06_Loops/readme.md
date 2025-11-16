# 06 Loops

Loops are used to execute the same block of code again and again, as long as a certain condition is true.

## `while` Loop

Loops through a block of code as long as the specified condition is true.

```php
while (condition is true) {
  // code to be executed
}
```

## `do...while` Loop

Loops through a block of code once, and then repeats the loop as long as the specified condition is true. The block of code is always executed at least once.

```php
do {
  // code to be executed
} while (condition is true);
```

## `for` Loop

Loops through a block of code a specified number of times.

```php
for (init counter; test counter; increment counter) {
  // code to be executed for each iteration
}
```

## `foreach` Loop

Loops through a block of code for each element in an array.

```php
foreach ($array as $value) {
  // code to be executed
}
```

You can also get the key of each element:

```php
foreach ($array as $key => $value) {
  // code to be executed
}
```

## `break` and `continue`

*   `break`: Jumps out of the current loop.
*   `continue`: Skips the current iteration of the loop and continues with the next.