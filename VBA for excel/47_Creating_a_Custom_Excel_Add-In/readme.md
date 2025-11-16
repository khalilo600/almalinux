# 47: Creating a Custom Excel Add-In

An Excel Add-In (`.xlam` file) is a special type of workbook that is designed to provide additional functionality to Excel. The key features of an add-in are:

-   **It's Hidden:** When an add-in is open, it is not visible in the normal Excel window. Its code, however, is fully available.
-   **It's Always Available:** Once installed, an add-in opens automatically (but hidden) whenever you start Excel. This makes it the perfect way to distribute custom functions (UDFs) or utility macros that you want to be available in any workbook.

## How to Create an Add-In

The process is straightforward:

1.  **Create a Standard Macro-Enabled Workbook (`.xlsm`)**
    -   Write all your VBA code (Subs, Functions, UserForms, Classes) in this workbook, just as you normally would.
    -   It's a good practice to create a "user interface" worksheet with instructions or buttons, even though it will be hidden in the final add-in.

2.  **Prepare the Workbook for Distribution**
    -   **Protect Your Code:** In the VBE, go to `Tools > VBAProject Properties`. On the `Protection` tab, check "Lock project for viewing" and set a password. This prevents users from seeing or accidentally changing your code.
    -   **Add Workbook Properties:** Go to `File > Info > Properties > Advanced Properties`. Fill in the `Title` and `Comments` on the `Summary` tab. This information will be visible in the Add-Ins dialog box.

3.  **Save as an Add-In (`.xlam`)**
    -   Go to `File > Save As`.
    -   In the `Save as type` dropdown, select **`Excel Add-In (*.xlam)`**.
    -   Excel will automatically switch the save location to the default Add-Ins folder for your user profile. It's highly recommended to save it here.
    -   Give your add-in a name and click `Save`.

4.  **Install the Add-In**
    -   Close and reopen Excel.
    -   Go to `File > Options > Add-ins`.
    -   At the bottom of the dialog, make sure "Excel Add-ins" is selected in the `Manage` dropdown, and click `Go...`.
    -   In the Add-Ins dialog, you should see the name of your add-in (the `Title` you set in the properties). If not, click `Browse...` to find your `.xlam` file.
    -   Check the box next to your add-in's name and click `OK`.

## How to Use the Add-In

-   **Macros:** Your `Public` Sub procedures will now appear in the Macros dialog (`Alt+F8`) and can be run from any open workbook.
-   **Custom Functions (UDFs):** Any `Public` Function you wrote will be available to use in worksheet formulas in any open workbook.
-   **Ribbon Customizations:** If you added RibbonX XML to your file before saving it as an add-in, your custom ribbon tabs and buttons will now appear every time you open Excel.

## Best Practices for Add-Ins

-   **Use `ThisWorkbook`:** When referring to the add-in file itself (e.g., to get its path), always use the `ThisWorkbook` object. `ActiveWorkbook` will refer to whatever workbook the user is currently using.
-   **Avoid `Select` and `Activate`:** Write your code to work on specific objects (`Dim ws As Worksheet`, `Set ws = ActiveWorkbook.Sheets(1)`). This makes your code more robust and prevents it from interfering with the user's active window.
-   **Provide a User Interface:** Even though the add-in is hidden, you can still show `UserForms` or add custom buttons to the ribbon to allow users to interact with your code.
