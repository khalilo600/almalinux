# 65: Using RegExp for Input Validation

Regular expressions are an excellent tool for validating complex user input, such as email addresses, phone numbers, or specific ID formats. Using `RegExp.Test()` is a powerful way to confirm that a string conforms to a required pattern.

This topic builds on the introduction to RegExp.

## Example 1: Validating an Email Address

Email address validation is a classic use case for regular expressions. While a truly perfect email regex is incredibly complex, a pattern that is "good enough" for most business applications is quite manageable.

**A reasonably good email pattern:** `^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$`

Let's break this down:
- `^`: Start of the string.
- `\w+`: One or more word characters (for the username part).
- `([\.-]?\w+)*`: Optionally, a group consisting of a dot or hyphen followed by more word characters. This group can repeat.
- `@`: The literal "@" symbol.
- `\w+([\.-]?\w+)*`: The domain name (same logic as the username).
- `(\.\w{2,3})+`: The top-level domain. A literal dot `.` followed by 2 or 3 word characters (like `com`, `net`, `uk`).
- `$`: End of the string.

### VBA Code

```vba
Function IsValidEmail(ByVal emailAddress As String) As Boolean
    Dim regex As Object
    Set regex = CreateObject("VBScript.RegExp")
    
    With regex
        .Pattern = "^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$"
        .IgnoreCase = True
        .Global = False ' We only need to test the whole string once
    End With
    
    IsValidEmail = regex.Test(emailAddress)
    
    Set regex = Nothing
End Function

Sub TestEmailValidator()
    Debug.Print "test@example.com: " & IsValidEmail("test@example.com") ' True
    Debug.Print "test.name@example.co.uk: " & IsValidEmail("test.name@example.co.uk") ' True
    Debug.Print "test@.com: " & IsValidEmail("test@.com") ' False
    Debug.Print "test@example: " & IsValidEmail("test@example") ' False
    Debug.Print "@example.com: " & IsValidEmail("@example.com") ' False
End Sub
```

## Example 2: Extracting Data with `.Execute()`

Sometimes you don't just want to validate text, you want to extract parts of it. The `.Execute()` method returns a `MatchCollection` containing all the matches.

Let's say we have a block of text and we want to find all the product codes, which have the format `PROD-` followed by 4 digits.

```vba
Sub ExtractProductCodes()
    Dim regex As Object
    Set regex = CreateObject("VBScript.RegExp")
    
    Dim textToSearch As String
    textToSearch = "Order 1 contains PROD-1234. Order 2 has PROD-5678 and an invalid code PROD-999."
    
    With regex
        .Pattern = "PROD-\d{4}"  ' The pattern: PROD- followed by 4 digits
        .Global = True         ' True is essential to find ALL matches
        .IgnoreCase = True
    End With
    
    Dim matches As Object ' MatchCollection
    Set matches = regex.Execute(textToSearch)
    
    If matches.Count > 0 Then
        Dim match As Object ' Match
        Debug.Print "Found " & matches.Count & " product codes:"
        
        For Each match In matches
            ' The .Value property of a match is the matched substring
            Debug.Print "- " & match.Value
        Next match
    Else
        Debug.Print "No product codes were found."
    End If
    
    Set regex = Nothing
End Sub
```

When you run this, the output in the Immediate Window will be:
```
Found 2 product codes:
- PROD-1234
- PROD-5678
```
Notice that `PROD-999` was not matched because the pattern required exactly 4 digits (`\d{4}`).
