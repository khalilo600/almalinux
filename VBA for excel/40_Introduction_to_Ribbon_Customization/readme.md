# 40: Introduction to Ribbon Customization

While UserForms are great for complex interfaces, sometimes you just want to add a simple button to Excel's main ribbon to run your macro. Customizing the ribbon is not done with VBA, but with **XML** (eXtensible Markup Language).

The process involves:
1.  Writing a simple XML file that defines your custom tab, group, and button.
2.  Adding this XML file into the Excel workbook's file structure.
3.  Writing a VBA macro (a "callback") that the ribbon button will execute.

## The Tool: Custom UI Editor

Manually editing the XML inside an Excel file (`.xlsx`, `.xlsm`) is complex and error-prone. The community-standard tool for this job is the **Office RibbonX Editor**. You will need to search for and download this free tool separately.

**Disclaimer:** The Custom UI Editor is an external, third-party tool and is not part of Microsoft Office.

## Step 1: Write the RibbonX XML

This XML code defines a new tab called "My Tab", a group within it called "My Tools", and a single large button called "Run My Macro".

```xml
<customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui">
  <ribbon>
    <tabs>
      <tab id="myCustomTab" label="My Tab">
        <group id="myCustomGroup" label="My Tools">
          <button 
              id="myMacroButton"
              label="Run My Macro"
              size="large"
              onAction="OnMyMacroRun"
              imageMso="HappyFace" />
        </group>
      </tab>
    </tabs>
  </ribbon>
</customUI>
```

-   `tab`: Defines a new tab on the ribbon.
-   `group`: Defines a group within the tab.
-   `button`: Defines the button.
    -   `id`: A unique name for the control.
    -   `label`: The text that appears on the button.
    -   `size`: `large` or `normal`.
    -   `onAction`: **This is the most important part.** It specifies the name of the VBA macro that will be called when the button is clicked.
    -   `imageMso`: Specifies a built-in Office icon for the button. There are thousands to choose from.

## Step 2: Use the Custom UI Editor

1.  Open your `.xlsm` file in the **Office RibbonX Editor**.
2.  In the menu, go to `Insert` > `Office 2010+ Custom UI Part` (this works for modern Excel versions).
3.  Paste the XML code from above into the editor window.
4.  Click the "Validate" button to check for errors in your XML.
5.  Save the file from within the editor. This embeds the XML into your workbook.

## Step 3: Write the VBA Callback Macro

Now, back in the normal Excel VBE, you need to create the VBA subroutine that the `onAction` attribute is pointing to.

The callback macro must have a specific signature: `(control As IRibbonControl)`.

```vba
' In a Standard Module

Option Explicit

' This is the callback procedure for our ribbon button.
' The name "OnMyMacroRun" must match the onAction attribute in the XML.
Public Sub OnMyMacroRun(control As IRibbonControl)
    ' The code you want to run goes here.
    MsgBox "Hello from the custom ribbon button!"
End Sub
```

## How It Works

1.  When you open the workbook, Excel reads the custom UI XML part.
2.  It builds the ribbon, adding your custom tab and button.
3.  When you click the "Run My Macro" button, Excel looks for a public macro named `OnMyMacroRun` (the `onAction` value) that has the correct `(control As IRibbonControl)` signature.
4.  It then executes that macro.

This is just a brief introduction. RibbonX can be used to create much more complex controls, including dynamic menus, galleries, and dropdowns, all of which can interact with your VBA code.
