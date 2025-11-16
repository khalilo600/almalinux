# 01: Introduction to Access VBA

While the core VBA language (variables, loops, functions) is the same as in Excel, VBA in Microsoft Access is used for very different purposes. 

Access is a database application. Therefore, Access VBA is primarily **data-centric** and **event-driven**. 

## Key Differences from Excel VBA

1.  **Object Model:** This is the biggest difference. Instead of `Workbooks`, `Worksheets`, and `Ranges`, the primary objects in Access are `Forms`, `Reports`, `Controls` (like text boxes and buttons), and data access objects like `Recordsets`.

2.  **Event-Driven Programming:** In Excel, you might write a single large macro that runs from start to finish. In Access, most of your code will be written in small procedures that respond to **events**. An event is an action that occurs, such as a user clicking a button, a form opening, or data being updated.

3.  **Focus on User Interface (Forms):** A large portion of Access VBA involves managing forms and the user's interaction with them. You will write code to validate data entered by a user, filter records, open other forms, and respond to button clicks.

4.  **Data Manipulation:** Access VBA is designed to interact with the database engine directly. You will use it to run queries, add new records, edit existing ones, and delete data, often using technologies like DAO or ADO.

## Where is Access VBA Code Stored?

Unlike Excel, where code can be in modules, class modules, or sheet modules, Access has a more specific structure:

-   **Standard Modules:** These are similar to Excel's standard modules and are used for general-purpose functions and subroutines that you want to call from anywhere in your application.
-   **Class Modules:** Same as in Excel, used for creating custom objects.
-   **Form and Report Modules:** This is where most of your code will live. Every form and report has its own private class module behind it. This is where you write the event handler procedures for that specific form or report and its controls.

## Example: The Classic Button Click Event

This is the most common type of Access VBA code.

1.  Create a new Form.
2.  Add a `Command Button` to the form.
3.  Select the button. In the Property Sheet, go to the `Event` tab.
4.  Click on the `On Click` event property, and select `[Event Procedure]` from the dropdown.
5.  Click the `...` button to open the VBA editor.

Access will automatically create the code template for you:

```vba
' This code is in the Form's private module

Private Sub MyButton_Click()
    ' Code to run when the button is clicked
    MsgBox "Hello from Access VBA!"
End Sub
```

This event-driven approach is the foundation of building interactive database applications in Access.
