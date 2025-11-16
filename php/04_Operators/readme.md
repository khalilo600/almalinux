# 04 Operators

Operators are used to perform operations on variables and values.

PHP divides operators in the following groups:

*   Arithmetic operators
*   Assignment operators
*   Comparison operators
*   Increment/Decrement operators
*   Logical operators
*   String operators
*   Array operators
*   Conditional assignment operators

## Arithmetic Operators

| Operator | Name       | Example     |
| :---:    | :---       | :---        |
| `+`      | Addition   | `$x + $y`   |
| `-`      | Subtraction| `$x - $y`   |
| `*`      | Multiplication| `$x * $y` |
| `/`      | Division   | `$x / $y`   |
| `%`      | Modulus    | `$x % $y`   |
| `**`     | Exponentiation| `$x ** $y`|

## Assignment Operators

The basic assignment operator is `=`. It means that the left operand gets set to the value of the expression on the right.

There are also "combined operators" for all of the arithmetic operators that operate on a variable and assign the result back to it.

| Operator | Example    | Is The Same As |
| :---:    | :---       | :---           |
| `+=`     | `$x += $y` | `$x = $x + $y` |
| `-=`     | `$x -= $y` | `$x = $x - $y` |
| `*=`     | `$x *= $y` | `$x = $x * $y` |
| `/=`     | `$x /= $y` | `$x = $x / $y` |
| `%=`     | `$x %= $y` | `$x = $x % $y` |

## Comparison Operators

Comparison operators are used to compare two values.

| Operator | Name                 | Example       |
| :---:    | :---                 | :---          |
| `==`     | Equal                | `$x == $y`    |
| `===`    | Identical            | `$x === $y`   |
| `!=`     | Not equal            | `$x != $y`    |
| `<>`     | Not equal            | `$x <> $y`    |
| `!==`    | Not identical        | `$x !== $y`   |
| `>`      | Greater than         | `$x > $y`     |
| `<`      | Less than            | `$x < $y`     |
| `>=`     | Greater than or equal to| `$x >= $y`|
| `<=`     | Less than or equal to| `$x <= $y`  |
| `<=>`    | Spaceship            | `$x <=> $y` |

## Logical Operators

Logical operators are used to combine conditional statements.

| Operator | Name | Example               |
| :---:    | :--- | :---                  |
| `and`    | And  | `$x < 10 and $y > 1`  |
| `or`     | Or   | `$x == 10 or $y == 1` |
| `xor`    | Xor  | `$x == 10 xor $y == 1`|
| `&&`     | And  | `$x < 10 && $y > 1`   |
| `||`     | Or   | `$x == 10 || $y == 1` |
| `!`      | Not  | `!$x`                 |

## String Operators

There are two operators for strings.

| Operator | Name           | Example                |
| :---:    | :---           | :---                   |
| `.`      | Concatenation  | `$txt1 . $txt2`        |
| `.=`     | Concatenation assignment| `$txt1 .= $txt2`|