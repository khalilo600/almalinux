# 81: Using VBA with Macros and the `RunCode` Action

While VBA is far more powerful than the Access macro system, they are not mutually exclusive. You can easily call a VBA `Public Function` from within an Access macro.

This technique can be useful for decoupling your user interface from your code, and it is the primary way that user interface macros (e.g., macros attached to form buttons) can execute VBA logic.

## The `RunCode` Macro Action

-   **Action:** `RunCode`
-   **Argument:** `Function Name`

This action calls a `Public Function` that is stored in a **standard module**. 

**Important:**
-   The procedure you call must be a `Function`, not a `Sub`.
-   The function cannot have any arguments.
-   The function must be `Public`.
-   The function must be in a standard module, not a form or class module.

## Example: Calling a VBA Function from a Button

Let's create a simple function and call it from a button on a form using an embedded macro.

### 1. Create the Public Function

Place this code in a **standard module** (e.g., `modGlobalFunctions`).

```vba
' In a Standard Module

Public Function OpenCustomerForm() As Boolean
    On Error GoTo ErrorHandler
    
    DoCmd.OpenForm "frmCustomers"
    OpenCustomerForm = True ' Return True on success
    
    Exit Function

ErrorHandler:
    MsgBox "Could not open the customer form.", vbCritical
    OpenCustomerForm = False ' Return False on failure
End Function
```

### 2. Create the Embedded Macro

1.  Open a form in Design View.
2.  Add a command button (`btnShowCustomers`).
3.  Select the button and go to the Property Sheet.
4.  On the `Event` tab, find the `On Click` property.
5.  Click the `...` builder button and choose **`Macro Builder`**.
6.  In the macro designer, add a new action.
7.  From the action dropdown, select **`RunCode`**.
8.  In the **`Function Name`** argument box below, type the name of your function, including the parentheses: `OpenCustomerForm()`
9.  Save and close the macro builder.

Now, the `On Click` property of the button will say `[Embedded Macro]`.

### How It Works

When you click the `btnShowCustomers` button, the embedded macro runs. The macro has only one step: it executes the `RunCode` action, which in turn finds and runs the `OpenCustomerForm()` public function in your standard module.

## Why Use This Pattern?

-   **Decoupling:** The form itself doesn't have any code in its code-behind module. This can make it easier to swap out forms or manage your code, as all the logic is centralized in standard modules rather than being scattered across many different form event procedures.
-   **Data Macros:** In modern Access, you can create **Data Macros** that are attached to table events (e.g., `After Insert`, `Before Delete`). These macros run at the data level. Data macros *cannot* call VBA directly, but they *can* use the `RunDataMacro` action to call another, standalone macro, which can then use `RunCode` to execute a VBA function. This provides a (convoluted) path from a table event to VBA code.

For most cases, calling a VBA event procedure directly from the `On Click` event (`[Event Procedure]`) is more straightforward. However, understanding `RunCode` is important for maintaining existing applications and for the few scenarios where it provides a useful layer of abstraction.
