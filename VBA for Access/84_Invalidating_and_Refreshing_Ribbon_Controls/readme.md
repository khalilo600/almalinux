# 84: Invalidating and Refreshing Ribbon Controls

Once you have captured the ribbon object using the `onLoad` callback (see previous topic), you can dynamically update the state of your custom ribbon controls.

The key principle to understand is that you cannot **push** a change to the ribbon. You cannot say `MyButton.Enabled = False`. Instead, you must tell the ribbon that a control is "invalid" or "dirty," and the ribbon will then **pull** the updated state from your VBA code by re-running the callbacks associated with that control.

## The `Invalidate` Methods

The `IRibbonUI` object (which you saved to a global variable like `g_ribbon`) has two methods for this:

-   **`Invalidate()`**: Invalidates **every single control** on your custom ribbon. This is a blanket approach that forces all callbacks (`getEnabled`, `getLabel`, `getVisible`, etc.) to run again.
-   **`InvalidateControl(ControlID As String)`**: Invalidates only **one specific control**, identified by its ID from the XML. This is much more efficient if you only need to update a single button or label.

## The Process

1.  **Dynamic Callbacks:** In your Ribbon XML, instead of hard-coding a property like `label="My Label"`, you use a `get...` callback, such as `getLabel="GetMyButtonLabel"`.
2.  **Implement Callbacks:** In a standard module, you write the public VBA functions for these callbacks. These functions will contain logic to determine what the label, enabled state, etc., should be.
3.  **Trigger an Invalidation:** In your application code (e.g., after a user moves to a new record on a form), you call `g_ribbon.InvalidateControl("MyButtonID")`.
4.  **Ribbon Refreshes:** The ribbon then automatically re-runs the `get...` callbacks for that control, pulling the new state from your VBA functions and updating the UI.

## Example: Enabling a Button Based on Form State

Let's create a ribbon button that should only be enabled when a specific form (`frmDataEntry`) is open.

### 1. The XML

Note the use of `getEnabled` instead of `enabled`.

```xml
<customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui" onLoad="OnRibbonLoad">
  <ribbon>
    <tabs>
      <tab id="myTab" label="My App">
        <group id="myGroup" label="Actions">
          <button id="btnSaveForm" 
                  label="Save Record" 
                  size="large" 
                  onAction="OnSaveRecord" 
                  getEnabled="GetSaveButtonEnabled" />
        </group>
      </tab>
    </tabs>
  </ribbon>
</customUI>
```

### 2. The VBA Code

```vba
' In a Standard Module (e.g., modRibbon)

Public g_ribbon As IRibbonUI

' --- Load and Invalidate --- 

Public Sub OnRibbonLoad(ByVal ribbon As IRibbonUI)
    Set g_ribbon = ribbon
End Sub

' A helper sub to refresh the ribbon
Public Sub RefreshRibbon()
    If Not g_ribbon Is Nothing Then
        g_ribbon.Invalidate
    End If
End Sub

' --- Callbacks for the Button ---

' onAction callback
Public Sub OnSaveRecord(ByVal control As IRibbonControl)
    ' Call the save method on the active form, if it exists
    If IsLoaded("frmDataEntry") Then
        Forms!frmDataEntry.SaveCurrentRecord
    End If
End Sub

' getEnabled callback
Public Sub GetSaveButtonEnabled(ByVal control As IRibbonControl, ByRef returnedVal)
    ' The ribbon passes a variable "returnedVal" by reference.
    ' We must set its value to True or False.
    returnedVal = IsLoaded("frmDataEntry")
End Sub

' --- Helper Function ---
Public Function IsLoaded(ByVal formName As String) As Boolean
    IsLoaded = (SysCmd(acSysCmdGetObjectState, acForm, formName) <> 0)
End Function
```

### 3. Tying it Together

Now, in the `Open` and `Close` events of the `frmDataEntry` form, we need to tell the ribbon to refresh itself.

```vba
' In the code module for frmDataEntry

Private Sub Form_Open(Cancel As Integer)
    RefreshRibbon ' Invalidate the ribbon so the button becomes enabled
End Sub

Private Sub Form_Close()
    RefreshRibbon ' Invalidate the ribbon so the button becomes disabled
End Sub
```

Now, the "Save Record" button on your custom ribbon will automatically enable itself whenever `frmDataEntry` is open and disable itself when it is closed.
