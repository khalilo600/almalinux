# 95: VBA Naming Conventions and Style

Adopting a consistent naming convention and code style is crucial for writing professional, readable, and maintainable VBA code. When you or others come back to your code months later, a consistent style makes it much easier to understand.

While there are several popular conventions, the key is to **choose one and stick to it**.

## Naming Conventions

### 1. Variables

Use **camelCase** for local variables and add a prefix to indicate the data type. This is a very common practice in the VBA community.

| Prefix | Data Type | Example | 
| :--- | :--- | :--- |
| `str` | String | `strUserName` |
| `lng` | Long | `lngRowCount` |
| `int` | Integer | `intCounter` |
| `dbl` | Double | `dblTaxRate` |
| `bln` | Boolean | `blnIsComplete` |
| `dt` | Date | `dtStartDate` |
| `obj` | Generic Object | `objShell` |
| `ws` | Worksheet | `wsDataSheet` |
| `wb` | Workbook | `wbReport` |
| `rng` | Range | `rngHeader` |
| `arr` | Array/Variant | `arrSalesData` |

**Module-level and Global variables** are often prefixed with `m_` or `g_` respectively:
`Private m_strAppName As String`
`Public g_lngAppID As Long`

### 2. Constants

Use **PascalCase** or **ALL_CAPS_WITH_UNDERSCORES**. Constants should be used for fixed values that don't change, like a tax rate or a file path.

`Public Const DEFAULT_TIMEOUT As Long = 30`
`Private Const PI_VALUE As Double = 3.14159`

### 3. Procedures (`Sub` and `Function`)

Use **PascalCase**. The name should be a clear verb phrase that describes what the procedure does.

**Good:**
`Public Sub CalculateSalesTotal()`
`Public Function IsValidEmail(ByVal emailAddress As String) As Boolean`
`Private Sub WriteLog(ByVal message As String)`

**Bad:**
`Public Sub Calc()` (Too short)
`Public Sub DoTheThing()` (Not descriptive)
`Public Sub sales_total_calculator()` (Inconsistent case)

### 4. Objects (UserForms, Classes, Modules)

Use **PascalCase** with a prefix.

| Prefix | Object Type | Example |
| :--- | :--- | :--- |
| `frm` | UserForm | `frmDataEntry` |
| `C` or `cls` | Class Module | `CEmployee`, `clsApiHandler` |
| `mod` | Standard Module | `modUtilities` |
| `I` | Interface Class | `IShape` |

## Code Style and Formatting

-   **Indentation:** Always indent your code consistently within blocks (`If...End If`, `For...Next`, `With...End With`). Use the Tab key, and aim for 3 or 4 spaces per indentation level.
-   **Whitespace:** Use blank lines to separate logical sections of your code to improve readability. 
-   **Line Length:** Avoid extremely long lines of code that require horizontal scrolling. Use the line continuation character (`_`) to break long lines.
    ```vba
    ws.Range("A1").AutoFilter Field:=1, _
                               Criteria1:="Some Value", _
                               Operator:=xlFilterValues
    ```
-   **`Option Explicit`:** Always have `Option Explicit` at the top of every module. This forces you to declare all your variables, which prevents countless errors caused by typos.

By following these conventions, you elevate your code from a simple macro to a professional, maintainable application.
