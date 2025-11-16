# 05 Control Structures

Control structures are the core of any programming language. They allow you to control the flow of execution of your code.

## Conditional Statements

Conditional statements allow you to perform different actions for different decisions.

### `if` Statement

Executes some code if one condition is true.

```php
if (condition) {
  // code to be executed if condition is true
}
```

### `if...else` Statement

Executes some code if a condition is true and another code if that condition is false.

```php
if (condition) {
  // code to be executed if condition is true
} else {
  // code to be executed if condition is false
}
```

### `if...elseif...else` Statement

Executes different codes for more than two conditions.

```php
if (condition1) {
  // code to be executed if condition1 is true
} elseif (condition2) {
  // code to be executed if condition1 is false and condition2 is true
} else {
  // code to be executed if all conditions are false
}
```

### `switch` Statement

Selects one of many blocks of code to be executed.

```php
switch (n) {
  case label1:
    // code to be executed if n=label1
    break;
  case label2:
    // code to be executed if n=label2
    break;
  default:
    // code to be executed if n is different from all labels
}
```