# 03: Variables and Data Types

## What is a Variable?

A variable is a named storage location in memory used to hold data that can change during the execution of your code. Using variables makes your code more readable, flexible, and easier to maintain.

## Declaring Variables

You declare a variable using the `Dim` statement (short for "Dimension").

**Syntax:**
`Dim variableName As DataType`

It's a best practice to always declare your variables before using them. To enforce this, you can write `Option Explicit` at the very top of your module. This will cause a compile error if you use a variable that hasn't been declared.

## Common Data Types

| Data Type | Description                               | Example Value        |
| :-------- | :---------------------------------------- | :------------------- |
| `String`  | Textual data.                             | `"Hello, World!"`    |
| `Integer` | Whole numbers from -32,768 to 32,767.     | `123`                |
| `Long`    | Larger whole numbers.                     | `100000`             |
| `Double`  | Double-precision floating-point numbers (for decimals). | `123.45`             |
| `Boolean` | `True` or `False`.                        | `True`               |
| `Date`    | Stores date and time values.              | `#12/31/2023#`       |
| `Object`  | A reference to an object (e.g., a Range). | `Range("A1")`        |
| `Variant` | Can hold any type of data. (Use sparingly) | `123` or `"Text"` or `True` |

## Example Code

This code declares two variables, assigns values to them, and then displays the result in a message box.

```vba
Option Explicit

Sub VariableExample()
    ' Declare variables
    Dim name As String
    Dim age As Integer

    ' Assign values to variables
    name = "Alice"
    age = 30

    ' Use the variables
    MsgBox name & " is " & age & " years old."
End Sub
```
