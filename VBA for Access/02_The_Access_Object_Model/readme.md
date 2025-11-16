# 02: The Access Object Model

The Access Object Model is a hierarchy of objects that you use to interact with and control every aspect of an Access database. Understanding this hierarchy is key to writing effective Access VBA.

Here is a simplified view of the most important objects:

```
Application
├── Forms
│   └── Form (e.g., frmCustomers)
│       └── Controls
│           └── Control (e.g., txtFirstName, btnSave)
├── Reports
│   └── Report (e.g., rptInvoice)
│       └── Controls
│           └── Control (e.g., lblTotal, shapeLine)
├── DoCmd
├── CurrentDb()
│   └── TableDefs, QueryDefs, Recordsets
└── CodeDb()
```

## Key Objects Explained

### `Application`
-   The top-level object representing the entire Microsoft Access application.
-   You can use it to control application-level settings, but it's often implied, so you don't need to type `Application.` before everything.

### `Forms` and `Reports`
-   These are collections of all the currently open forms and reports, respectively.
-   You can refer to a specific form or report by its name: `Forms("frmCustomers")` or `Reports("rptInvoice")`.

### `Controls`
-   Every form and report has a `Controls` collection, which contains all the individual elements on it, like text boxes, labels, combo boxes, and buttons.
-   You refer to a control by its name: `Forms("frmCustomers").Controls("txtFirstName")`.

### `Me` Keyword
-   When you are writing code *inside a form or report's module*, you can use the `Me` keyword as a shortcut to refer to that form or report itself.
-   `Me` is extremely important and is the preferred way to refer to the current object.
    -   `Me.txtFirstName.Value` is better than `Forms!frmCustomers!txtFirstName.Value`.

### `DoCmd`
-   The `DoCmd` object is not a collection but a special object used to execute common Access commands.
-   It's a workhorse for UI interactions.
-   Examples:
    -   `DoCmd.OpenForm "frmCustomers"`
    -   `DoCmd.OpenReport "rptInvoice", acViewPreview`
    -   `DoCmd.Close acForm, "frmCustomers"`
    -   `DoCmd.RunSQL "DELETE * FROM tblTemp;"`

### `CurrentDb()` and `CodeDb()`
-   These are functions that return a `Database` object, which you use to interact with the data itself (tables, queries, recordsets).
-   **`CurrentDb()`**: Refers to the database currently open in the user interface. It's the one you will use most often for data manipulation (DAO).
-   **`CodeDb()`**: Refers to the database in which the currently running code is stored. In a simple `.accdb` file, `CurrentDb` and `CodeDb` are the same. They can be different in more complex scenarios like when using an `.mde` file with a separate back-end database.

Understanding these core objects is the first step to navigating and controlling your Access application with VBA.
