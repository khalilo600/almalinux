# 43: Working with JSON APIs

Many modern web services and APIs (Application Programming Interfaces) provide data in **JSON** (JavaScript Object Notation) format. JSON is a lightweight, human-readable format for data exchange.

VBA does not have a built-in, native parser for JSON. This is a significant limitation. To work with JSON, you must use a third-party parsing library.

## The Solution: A JSON Parsing Library

One of the most popular and robust solutions is the open-source **`VBA-JSON`** library, which you can find on GitHub. You would need to download the `JsonConverter.bas` file from that project and import it into your VBA project.

**Disclaimer:** This requires importing code from an external source. Always be cautious and understand the code you are adding to your projects.

Assuming you have imported this library, you can easily parse JSON into VBA objects.

## Example: Consuming a Simple JSON API

Let's use a sample API that returns a list of users in JSON format.

**API Endpoint:** `https://jsonplaceholder.typicode.com/users`

**Sample JSON Response:**
```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz"
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "username": "Antonette",
    "email": "Shanna@melissa.tv"
  }
]
```

This code will call the API, get the JSON string, and parse it into a format VBA can use.

```vba
' This code assumes you have imported the VBA-JSON library
' into a module named JsonConverter.

Sub GetUsersFromApi()
    Dim http As Object
    Dim jsonResponse As String
    Dim parsedJson As Variant ' The parser will return Dictionaries and Collections
    Dim user As Dictionary
    Dim url As String
    
    Set http = CreateObject("MSXML2.XMLHTTP")
    url = "https://jsonplaceholder.typicode.com/users"
    
    http.Open "GET", url, False
    http.Send
    
    If http.Status <> 200 Then
        MsgBox "API request failed!"
        Exit Sub
    End If
    
    jsonResponse = http.responseText
    
    ' --- PARSE THE JSON --- 
    ' Use the parsing function from the imported library
    Set parsedJson = JsonConverter.ParseJson(jsonResponse)
    
    ' --- PROCESS THE PARSED DATA --- 
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets.Add
    ws.Name = "API Users"
    
    ' Add headers
    ws.Range("A1").Value = "ID"
    ws.Range("B1").Value = "Name"
    ws.Range("C1").Value = "Email"
    
    Dim i As Long
    i = 2
    
    ' The top level of the JSON is an array, which the parser converts to a Collection.
    ' Each item in the collection is an object, which the parser converts to a Dictionary.
    For Each user In parsedJson
        ws.Cells(i, 1).Value = user("id")
        ws.Cells(i, 2).Value = user("name")
        ws.Cells(i, 3).Value = user("email")
        i = i + 1
    Next user
    
    ws.Columns.AutoFit
    MsgBox "Successfully imported " & parsedJson.Count & " users from the API."
End Sub
```

### Explanation

1.  **HTTP Request:** We perform a standard GET request to the API endpoint to retrieve the JSON data as a string.
2.  **`JsonConverter.ParseJson`:** We pass the raw JSON string to this function from the library we imported. It does the hard work of parsing the structure.
3.  **Resulting Objects:** The parser is smart. It converts JSON objects (`{...}`) into `Scripting.Dictionary` objects and JSON arrays (`[...]`) into `Collection` objects. This nested structure of Dictionaries and Collections perfectly represents the original JSON.
4.  **Accessing Data:** We can then loop through the `Collection` of users. Each `user` is a `Dictionary`, and we can access its data by using the JSON property names as keys (e.g., `user("id")`, `user("name")`).
