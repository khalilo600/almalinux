# 64: Introduction to Regular Expressions (RegExp)

**Regular Expressions**, often shortened to **RegExp**, are a powerful tool for finding and manipulating patterns in text. They are far more advanced than simple string functions like `InStr` or `Like`.

With RegExp, you can answer complex questions like:
-   Does this string contain a valid email address?
-   Find all the phone numbers in this block of text.
-   Does this product code start with three letters followed by exactly five numbers?

VBA can use the **VBScript Regular Expressions** library to perform these tasks.

## Creating the RegExp Object

We will use **Late Binding** to create the `RegExp` object.

```vba
Dim regex As Object
Set regex = CreateObject("VBScript.RegExp")
```

## Key RegExp Properties

-   `.Pattern As String`: This is the most important property. It's where you define the pattern you are searching for.
-   `.Global As Boolean`: If `True`, the search will find *all* matches in the text. If `False` (the default), it will stop after finding the first match.
-   `.IgnoreCase As Boolean`: If `True`, the search will be case-insensitive.

## Key RegExp Methods

-   `.Test(text As String) As Boolean`: Returns `True` if the pattern is found anywhere in the text, and `False` otherwise.
-   `.Execute(text As String) As MatchCollection`: Returns a collection of all the matches found in the text. This is used to extract the matching substrings.

## Basic Pattern Syntax

Regular expression patterns can look cryptic at first. Here are some of the most basic building blocks:

| Character | Meaning | Example | Matches |
| :--- | :--- | :--- | :--- |
| `.` | Any single character (except newline) | `c.t` | "cat", "cot", "c#t" |
| `\d` | Any digit (0-9) | `\d\d` | "12", "99", "05" |
| `\s` | Any whitespace character (space, tab) | `a\sb` | "a b" |
| `\w` | Any word character (a-z, A-Z, 0-9, _) | `\w\w\w` | "cat", "123", "a_b" |
| `[abc]` | Any single character in the set | `gr[ae]y` | "gray", "grey" |
| `[^abc]` | Any single character NOT in the set | `h[^o]t` | "hat", "hit" (but not "hot") |
| `*` | Zero or more of the preceding character | `ca*t` | "ct", "cat", "caaat" |
| `+` | One or more of the preceding character | `ca+t` | "cat", "caaat" (but not "ct") |
| `?` | Zero or one of the preceding character | `colou?r` | "color", "colour" |
| `{n}` | Exactly `n` of the preceding character | `\d{3}` | "123", "987" |
| `{n,m}` | Between `n` and `m` of the preceding char | `\d{2,4}` | "12", "123", "1234" |
| `^` | Start of the string | `^A` | "Apple" (but not "An Apple") |
| `$` | End of the string | `t$` | "cat" (but not "catch") |

## Example: Using `.Test()`

Let's test if a string contains a three-digit number.

```vba
Sub TestForThreeDigits()
    Dim regex As Object
    Set regex = CreateObject("VBScript.RegExp")
    
    Dim textToSearch As String
    textToSearch = "The product code is ABC-123-XYZ."
    
    With regex
        .Pattern = "\d{3}"  ' The pattern is: exactly 3 digits
        .Global = True
        .IgnoreCase = True
    End With
    
    If regex.Test(textToSearch) Then
        MsgBox "The string contains a three-digit number."
    Else
        MsgBox "No three-digit number was found."
    End If
    
    Set regex = Nothing
End Sub
```

In the next topic, we will use the `.Execute()` method to extract the matching data.
