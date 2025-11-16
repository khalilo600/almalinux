# 02: The Visual Basic Editor (VBE)

## What is the VBE?

The Visual Basic Editor (VBE) is the integrated development environment (IDE) where you write and edit your VBA code.

## How to Open the VBE

You can open the VBE in a few ways:

-   Click the **Visual Basic** button on the **Developer** tab.
-   Press the keyboard shortcut **`Alt + F11`**.

## Key Components of the VBE

The VBE has several important windows that you will use regularly.

### 1. Project Explorer (Ctrl + R)

-   Located on the left side by default.
-   Displays a tree view of all the open workbooks and their contents (sheets, modules, userforms, class modules).
-   Your VBA code is typically stored in **Modules**. To add one, right-click your workbook project > `Insert` > `Module`.

### 2. Code Window (F7)

-   This is the main area where you write your code.
-   Each module, form, or sheet has its own code window. You can open it by double-clicking the object in the Project Explorer.

### 3. Properties Window (F4)

-   Located on the left, below the Project Explorer by default.
-   Displays the properties of the selected object (e.g., a workbook, sheet, or userform control). You can change the name, color, and other attributes of objects here.

### 4. Immediate Window (Ctrl + G)

-   Usually at the bottom of the screen.
-   Used for debugging code, testing single lines of code, and printing values. For example, you can type `Debug.Print Range("A1").Value` to see the value of cell A1 immediately.
