# 38: Creating Custom Ribbon XML

Just like in Excel, you can customize the ribbon in Access to add your own tabs, groups, and buttons that can run your VBA code. This provides a much more professional and integrated user experience than a simple switchboard form.

The process uses **RibbonX**, which is an XML-based markup language.

## The Process

1.  **Write the XML:** Create an XML document that defines the structure of your custom ribbon.
2.  **Store the XML:** Store the XML in a special system table within your Access database named `USysRibbons`.
3.  **Set Startup Options:** Tell Access to use your custom ribbon when the application starts.
4.  **Write VBA Callbacks:** Create the `Public Sub` procedures in a standard module that the ribbon buttons will call.

## Step 1: Write the RibbonX XML

This XML will create a new tab called "My App Tools" with a group and a button.

```xml
<customUI xmlns="http://schemas.microsoft.com/office/2009/07/customui">
  <ribbon startFromScratch="false">
    <tabs>
      <tab id="myCustomTab" label="My App Tools">
        <group id="myCustomGroup" label="Reporting Tools">
          <button 
              id="myReportButton"
              label="Run Sales Report"
              size="large"
              onAction="OnRunSalesReport"
              imageMso="ChartTypeColumnClustered" />
        </group>
      </tab>
    </tabs>
  </ribbon>
</customUI>
```

-   `startFromScratch="false"`: This means your custom tab will be added to the existing Access ribbon. If `True`, all default tabs would be hidden.
-   `onAction="OnRunSalesReport"`: This specifies the name of the VBA `Sub` that will be called when the button is clicked. This is the "callback".
-   `imageMso`: The name of a built-in Office icon.

## Step 2: Store the XML in `USysRibbons`

1.  You must create a table named `USysRibbons`. This is a system table, and to see it, you may need to right-click the Navigation Pane header and select `Navigation Options > Show System Objects`.
2.  The table must have the following fields:
    -   `RibbonName` (Text)
    -   `RibbonXml` (Long Text / Memo)
3.  Create a new record in this table:
    -   **RibbonName:** `MainRibbon` (you can call it anything)
    -   **RibbonXml:** Paste the entire XML code from Step 1 into this field.

## Step 3: Set Startup Options

1.  Go to `File > Options > Current Database`.
2.  In the `Ribbon and Toolbar Options` section, find the **`Ribbon Name`** dropdown.
3.  Select the name you gave your ribbon in the `USysRibbons` table (e.g., `MainRibbon`).
4.  Click `OK`. You will need to close and reopen the database for the changes to take effect.

## Step 4: Write the VBA Callback

Now, in a **standard module**, you must create the public subroutine that was specified in the `onAction` attribute of the button.

```vba
' In a Standard Module

Option Explicit

' The callback procedure for the ribbon button.
' It MUST be a Public Sub and take the IRibbonControl object as an argument.
Public Sub OnRunSalesReport(ByVal control As IRibbonControl)
    ' Code to run when the button is clicked
    DoCmd.OpenReport "rptSales", acViewPreview
End Sub
```

Now, when you close and reopen your database, you will see your "My App Tools" tab on the ribbon. Clicking the "Run Sales Report" button will execute the `OnRunSalesReport` procedure and open your report.

This method provides a seamless and professional way to integrate your application's functionality directly into the Access user interface.
