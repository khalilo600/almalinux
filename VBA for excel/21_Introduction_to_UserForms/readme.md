# 21: Introduction to UserForms

A UserForm is a custom window or dialog box that you can create to provide a more user-friendly way for people to interact with your macro. Instead of using simple `InputBox` functions, you can build sophisticated interfaces with various controls like text boxes, dropdown lists, and buttons.

## Inserting a UserForm

1.  Open the VBA Editor (`Alt + F11`).
2.  In the Project Explorer, right-click on your workbook's project.
3.  Go to `Insert` > `UserForm`.

This will add a new UserForm to your project and open it in the designer. You will also see a floating window called the **Toolbox**, which contains all the controls you can add to your form.

## The UserForm Environment

-   **Designer:** The visual representation of your form where you can place and arrange controls.
-   **Code Window (F7):** Every UserForm has a code module behind it. This is where you write the VBA code that makes the form interactive (e.g., what happens when a button is clicked).
-   **Toolbox:** Contains controls like `Label`, `TextBox`, `CommandButton`, etc., that you can drag onto your form.
-   **Properties Window (F4):** Allows you to change the properties of the UserForm itself (e.g., its `Name`, `Caption`) and any control on it (e.g., a button's `Caption`, a textbox's `Text`).

## Showing and Hiding a UserForm

To show a UserForm, you call its `.Show` method from a standard module. To close it, you typically use the `Unload` statement within the form's own code.

### Step 1: Create a Sub to Show the Form

Place this code in a **standard module**.

```vba
' In a Standard Module

Sub ShowMyForm()
    ' This will display UserForm1 to the user
    UserForm1.Show
End Sub
```

### Step 2: Add Code to the UserForm to Close It

1.  Add a `CommandButton` to your UserForm from the Toolbox.
2.  In the Properties window, change its `(Name)` to `btnCancel` and its `Caption` to `Cancel`.
3.  Double-click the new `Cancel` button on your form. This will open the code window for the form.
4.  Add the `Unload Me` code inside the button's click event.

```vba
' In the UserForm1 Code Module

Private Sub btnCancel_Click()
    ' Unload Me refers to the form itself
    Unload Me
End Sub
```

Now you can run the `ShowMyForm` macro. The form will appear. When you click the `Cancel` button, the form will close.

## Modal vs. Modeless

By default, UserForms are **Modal**. This means that when the form is open, the user **cannot** interact with the Excel worksheet until the form is closed.

You can also show a form as **Modeless**, which allows the user to interact with the worksheet while the form is still open.

`UserForm1.Show vbModeless`

This is useful for toolbars or helper windows.
