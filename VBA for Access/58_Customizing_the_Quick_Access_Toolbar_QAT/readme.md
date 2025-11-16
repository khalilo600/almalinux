# 58: Customizing the Quick Access Toolbar (QAT)

The Quick Access Toolbar (QAT) is the small toolbar located at the very top of the Access window, next to the application icon. It provides a place for users to put their most frequently used commands.

You can customize the QAT in two ways: manually or programmatically.

## 1. Manual Customization (User-level)

This is the simplest method and is intended for individual users to customize their own experience.

1.  Click the small dropdown arrow at the end of the QAT.
2.  Select **`More Commands...`**.
3.  In the `Access Options` dialog that appears, you can:
    -   Choose commands from the left list (you can change the "Choose commands from:" dropdown to `Macros` to find your public VBA subs).
    -   Click `Add >>` to add them to the QAT.
    -   Use the up/down arrows on the right to reorder them.

When you add a macro, you can click the `Modify...` button to choose a friendly display name and icon for it.

**Important:** These customizations are typically stored for the **current user**, not within the database file itself. If you send the database to another user, they will not see your QAT customizations.

## 2. Programmatic Customization (Application-level)

If you want to distribute a database with a pre-configured QAT that is the same for all users, you must use **RibbonX XML**, just like you would for customizing the main ribbon.

The QAT is considered part of the ribbon from an XML perspective.

### The XML

You would add a `<qat>` section inside your `<customUI>` XML. This XML would be stored in the `USysRibbons` table (see Topic 38).

**Example XML:**

```xml
<customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui">
  <ribbon startFromScratch="false">
    <!-- Your normal tab/group/button definitions can go here -->
  </ribbon>

  <qat>
    <sharedControls>
      <button 
          id="myQatButton"
          label="Run Special Report"
          onAction="OnRunSpecialReport"
          imageMso="HappyFace" />
      <control idMso="FileSave" />
    </sharedControls>
  </qat>
</customUI>
```

### Explanation

-   **`<qat>`**: The main container for the QAT customization.
-   **`<sharedControls>`**: This section defines the controls that will appear on the QAT for every user of this database.
-   **`<button ... />`**: This is a custom button that you define. The `onAction` attribute specifies a VBA callback procedure, just like a normal ribbon button.
-   **`<control idMso="FileSave" />`**: This adds a built-in Office control to the QAT. `FileSave` is the `idMso` for the standard Save command. You can find lists of all the `idMso` values online.

### The VBA Callback

You still need to provide the public VBA subroutine for your custom button in a standard module.

```vba
' In a Standard Module

Public Sub OnRunSpecialReport(ByVal control As IRibbonControl)
    MsgBox "Running the special report from the QAT!"
    ' ... code to open a report ...
End Sub
```

**Conclusion:**
-   For personal shortcuts, use the manual `More Commands...` method.
-   To distribute an application with a standardized QAT for all users, you must use RibbonX XML.
