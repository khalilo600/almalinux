# 88: Using the Built-in Filter-by-Form

**Filter-by-Form (FBF)** is a built-in Access feature that allows users to create a filter for a form by entering criteria into a special, datasheet-like view of the form.

Instead of seeing the data, the user sees blank controls where they can type criteria (e.g., `>100` in a number field, `"London"` in a text field) or select values from dropdown lists.

While you can create your own custom search forms for more control, you can also invoke the built-in FBF feature programmatically with VBA.

## Invoking Filter-by-Form

You can start a Filter-by-Form session using the `DoCmd.RunCommand` method.

```vba
' In a form's code module

Private Sub btnFilterByForm_Click()
    ' Puts the current form into Filter-by-Form mode
    DoCmd.RunCommand acCmdFilterByForm
End Sub
```

When this code runs, the form will switch to the FBF view. The user can then enter their criteria. A special "Filter by Form" ribbon tab will appear with two key buttons:

-   **`Apply Filter`**: Applies the criteria and returns to the normal Form View, showing only the filtered records.
-   **`Close Filter`**: Closes the FBF view and returns to the form without changing the current filter.

## Applying a Filter in Code

After the user has entered criteria in FBF mode, you can apply the filter using VBA.

```vba
Private Sub btnApplyFBF_Click()
    ' This assumes the form is currently in FBF mode
    
    ' Apply the filter that the user has built
    Me.FilterOn = True
End Sub
```

## Pre-populating FBF Criteria

You can programmatically set the criteria for the user before showing them the FBF view.

```vba
Sub StartFilteredFBF()
    ' Open the target form
    DoCmd.OpenForm "frmOrders"
    
    ' Switch it to FBF mode
    DoCmd.RunCommand acCmdFilterByForm
    
    ' Now, set a value in one of the controls.
    ' This will become a criterion for the filter.
    Forms!frmOrders!Country.Value = "Germany"
    
    MsgBox "Filter-by-Form has been pre-populated with 'Germany'." & vbCrLf & _
           "The user can now add more criteria or apply the filter."
End Sub
```

## When to Use Filter-by-Form

-   **Ad-hoc Queries:** It's excellent for users who are comfortable with Access and want a powerful, ad-hoc way to query data without needing a pre-built search form.
-   **Simple Filtering:** For quick, single-field filters, it can be very fast.

## Limitations

-   **Complexity:** It can be confusing for non-technical users.
-   **Lack of Control:** You have less control over the user experience compared to building your own custom search form. With a custom form, you can provide user-friendly controls like date pickers and cascading combo boxes, and you can perform complex validation on their input.

For most deployed applications, creating a dedicated, unbound **custom search form** (see Topic 89) is a more user-friendly and robust solution. However, `acCmdFilterByForm` is a useful tool to have for building developer utilities or for applications where users are more technically savvy.
