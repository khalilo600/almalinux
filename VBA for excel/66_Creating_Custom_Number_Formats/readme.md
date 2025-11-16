# 66: Creating Custom Number Formats

Excel's number formatting is incredibly powerful, but sometimes the built-in formats don't quite meet your needs. You can create your own custom number formats to display numbers, dates, and text in almost any way you can imagine.

You can apply these formats manually through the `Format Cells` dialog (`Ctrl+1`) or programmatically with VBA.

## The Structure of a Number Format

A custom number format code can have up to four sections, separated by semicolons:

`POSITIVE;NEGATIVE;ZERO;TEXT`

-   **Section 1 (POSITIVE):** How positive numbers should be formatted.
-   **Section 2 (NEGATIVE):** How negative numbers should be formatted.
-   **Section 3 (ZERO):** How zero values should be formatted.
-   **Section 4 (TEXT):** How text values should be formatted.

You don't need to specify all four sections. If you only specify one, it applies to all numbers.

## Key Formatting Codes

| Code | Description | Example |
| :--- | :--- | :--- |
| `0` | Digit placeholder. Displays a digit or a zero. | `0.00` on `1.2` -> `1.20` |
| `#` | Digit placeholder. Displays a digit or nothing. | `#.##` on `1.2` -> `1.2` |
| `?` | Digit placeholder. Adds spaces for insignificant zeros. | `?.??` (used to align decimals) |
| `.` | Decimal point. | | 
| `,` | Thousands separator. | `#,##0` on `12345` -> `12,345` |
| `[Color]` | Displays the section in a specific color. | `[Red]` `[Blue]` `[Green]` etc. |
| `[Condition]`| Applies the format only if a condition is met. | `[>1000]` `[<=0]` |
| `"text"` | Displays the literal text inside the quotes. | `"USD " #,##0` -> `USD 1,234` |
| `@` | Text placeholder (used in the TEXT section). | `"Note: " @` on `Hello` -> `Note: Hello` |
| `*c` | Repeats the character `c` to fill the column width. | `* ` (e.g., `_(* #,##0_);_(* (#,##0);_(* "-"??_);_(@_)` is the Accounting format) |

## Applying Custom Formats with VBA

You apply a custom format by setting the `.NumberFormat` property of a `Range` object.

```vba
Sub ApplyCustomFormats()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    ws.Cells.Clear
    ws.Columns("A").ColumnWidth = 25
    
    ' --- Example 1: Phone Number ---
    ws.Range("A1").Value = 1234567890
    ws.Range("A1").NumberFormat = "(000) 000-0000"
    ' Result: (123) 456-7890
    
    ' --- Example 2: Positive/Negative/Zero ---
    ws.Range("A2").Value = 1500
    ws.Range("A3").Value = -50
    ws.Range("A4").Value = 0
    ws.Range("A2:A4").NumberFormat = "[Green]#,##0;[Red](#,##0);[Blue]""Zero"""
    ' Result A2: 1,500 (in green)
    ' Result A3: (50) (in red)
    ' Result A4: Zero (in blue)
    
    ' --- Example 3: Hiding Zeros ---
    ws.Range("A5").Value = 10
    ws.Range("A6").Value = 0
    ws.Range("A5:A6").NumberFormat = "0;0;" ' The third section is blank, so zeros are hidden
    
    ' --- Example 4: Adding Text ---
    ws.Range("A7").Value = 25
    ws.Range("A7").NumberFormat = "0 ""Units"""
    ' Result: 25 Units
    
    ' --- Example 5: Conditional Formatting for Large Numbers ---
    ws.Range("A8").Value = 5000000
    ws.Range("A8").NumberFormat = "[>999999]#.0,,"" M"";[>999]#.0,"" K"";0"
    ' Result: 5.0 M (divides by 1,000,000)
    ws.Range("A9").Value = 5000
    ws.Range("A9").NumberFormat = ws.Range("A8").NumberFormat
    ' Result: 5.0 K (divides by 1,000)
End Sub
```
