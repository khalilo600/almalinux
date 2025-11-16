# 80: Multi-User Considerations and Record Locking

When you split your database and allow multiple users to work with the data simultaneously, you must consider how to handle situations where two users try to edit the same record at the same time. This is managed through Access's **record locking** mechanism.

## Pessimistic vs. Optimistic Locking

There are two main strategies for record locking:

1.  **Pessimistic Locking ("Edited Record" in Access):**
    -   **How it works:** As soon as a user starts editing a record, Access places a lock on that record in the back-end data file.
    -   No other user can edit that record until the first user saves their changes and moves to a different record.
    -   If a second user tries to edit the locked record, they will see a "locked" icon in the record selector and will be unable to make changes.
    -   **Pros:** Prevents write conflicts from ever happening.
    -   **Cons:** Can be overly restrictive. If a user walks away from their desk while editing a record, that record remains locked for everyone else.

2.  **Optimistic Locking ("No Locks" in Access):**
    -   **How it works:** Access does **not** lock the record when a user starts editing it. Multiple users can edit the same record on their respective forms at the same time.
    -   The lock only happens for a split second when a user tries to **save** their changes.
    -   If User A saves their changes, and then User B (who had also been editing the original version of the record) tries to save *their* changes, Access will detect a **write conflict**.
    -   Access will then display a dialog box to User B, showing them User A's changes and giving them the option to `Save Record` (overwriting User A's changes), `Copy to Clipboard`, or `Drop Changes`.
    -   **Pros:** Much more flexible and allows for greater concurrency.
    -   **Cons:** You have to handle the write conflicts when they occur.

## Setting the Locking Strategy

You can set the default locking strategy for the entire database, and you can also set it for individual forms.

-   **Database Level:** `File > Options > Client Settings > Advanced > Default record locking`.
    -   **No Locks:** Optimistic locking (Recommended default).
    -   **All Records:** Locks the entire table/query when a form is opened. Very restrictive, rarely used.
    -   **Edited Record:** Pessimistic locking.

-   **Form Level:** In the form's Design View, open the Property Sheet and go to the `Data` tab.
    -   **`Record Locks` Property:** You can override the database default here. Setting it to `Edited Record` will enforce pessimistic locking for this form only.

## Handling Write Conflicts (Error 3197)

When a write conflict occurs with optimistic locking, Access raises **Error 3197**. You can trap this in your form's `Error` event to provide a more user-friendly experience than the default dialog box.

```vba
' In a form's code module

Private Sub Form_Error(DataErr As Integer, Response As Integer)
    Const WRITE_CONFLICT As Integer = 3197
    
    If DataErr = WRITE_CONFLICT Then
        ' Tell Access we are handling this error ourselves
        Response = acDataErrContinue
        
        Dim choice As VbMsgBoxResult
        choice = MsgBox("This record has been changed by another user since you started editing it." & vbCrLf & vbCrLf & _
                        "Do you want to save your changes and overwrite the other user's changes?", _
                        vbYesNo + vbQuestion, "Write Conflict")
                        
        If choice = vbYes Then
            ' If Yes, tell Access to try saving again. This will overwrite the other user's changes.
            ' This is not a standard Access feature; it requires more complex code to force the save.
            ' A simpler approach is to just refresh the form.
            MsgBox "Your changes have been discarded. Please review the latest data and try again."
            Me.Requery
        Else
            ' If No, undo the user's changes and show the latest data
            Me.Undo
            MsgBox "Your changes have been cancelled."
        End If
    End If
End Sub
```

For most modern applications, **Optimistic Locking (`No Locks`)** is the standard and preferred method, as it provides the best balance of user flexibility and data integrity, provided you have a strategy for handling the occasional write conflict.
