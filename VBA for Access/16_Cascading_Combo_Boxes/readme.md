# 16: Cascading Combo Boxes

A cascading combo box is a common and powerful feature in Access forms where the selection in a first combo box filters the list of choices available in a second combo box.

For example:
1.  User selects a **Country** from `cboCountry`.
2.  The `cboCity` combo box then updates to show only the cities in the selected country.

This is achieved by dynamically changing the `Row Source` of the second combo box in the `AfterUpdate` event of the first one.

## Setup

Let's assume you have two tables:

-   **`tblCountries`**: `CountryID`, `CountryName`
-   **`tblCities`**: `CityID`, `CityName`, `CountryID` (Foreign Key)

And a form with two combo boxes:

-   **`cboCountry`**
    -   **Row Source:** `SELECT CountryID, CountryName FROM tblCountries ORDER BY CountryName;`
    -   **Bound Column:** 1
    -   **Column Count:** 2
    -   **Column Widths:** `0;3` (Hide ID, show name)

-   **`cboCity`**
    -   **Row Source:** (Initially blank is fine)
    -   **Bound Column:** 1
    -   **Column Count:** 2
    -   **Column Widths:** `0;3`

## The VBA Code

The logic goes in the `AfterUpdate` event of the *first* combo box (`cboCountry`).

```vba
' In the form's code module

Private Sub cboCountry_AfterUpdate()
    Dim strSQL As String
    
    ' Check if the user selected a country. The value of the combo box
    ' is its bound column (CountryID).
    If IsNull(Me.cboCountry.Value) Then
        ' If no country is selected, clear the city combo box
        Me.cboCity.RowSource = ""
        Me.cboCity.Value = Null
    Else
        ' If a country was selected, build a new SQL statement
        ' for the city combo box's Row Source.
        strSQL = "SELECT CityID, CityName FROM tblCities " & _
                 "WHERE CountryID = " & Me.cboCountry.Value & " " & _
                 "ORDER BY CityName;"
                 
        ' Assign the new SQL to the RowSource property
        Me.cboCity.RowSource = strSQL
    End If
    
    ' Requery the city combo box to make it update with the new source.
    ' While assigning a new RowSource often does this automatically,
    ' being explicit is good practice.
    Me.cboCity.Requery
End Sub
```

### How It Works

1.  **`cboCountry_AfterUpdate()`**: This event procedure runs automatically as soon as the user selects a value from the `cboCountry` dropdown.
2.  **Check for Null:** We first check if the user cleared the selection. If so, we should clear the dependent combo box.
3.  **Build SQL:** If a country was selected, we build a new SQL string for the `cboCity`'s `RowSource`. The crucial part is the `WHERE` clause: `WHERE CountryID = " & Me.cboCountry.Value`. This filters the `tblCities` table to only include records that match the ID of the country the user just selected.
4.  **Assign New `RowSource`**: We set the `RowSource` property of `cboCity` to our newly created SQL string.
5.  **`.Requery`**: This method tells the control to refresh itself using its (now updated) `RowSource`. The user will now see the filtered list of cities in the dropdown.

This same technique can be chained for three or more combo boxes (e.g., Country -> State -> City), with each combo box's `AfterUpdate` event requerying the next one in the chain.
