# 18: Debugging Tools

No one writes perfect code on the first try. Debugging is the process of finding and fixing errors in your code. The VBA Editor provides several essential tools to help you do this systematically, rather than just guessing what's wrong.

## The Debug Toolbar

It's helpful to have the `Debug` toolbar visible. Go to `View` > `Toolbars` and check `Debug`.

## 1. Breakpoints (F9)

A breakpoint is a marker you place on a line of code. When you run your macro, execution will **pause** *before* that line is executed. This allows you to inspect the state of your program at that exact moment.

**How to Use:**
-   Click in the grey margin to the left of a line of code, or click on the line and press `F9`.
-   A red dot will appear, and the line will be highlighted.
-   Run your code. It will stop at the breakpoint.
-   Press `F5` to continue execution until the next breakpoint or the end of the procedure.

## 2. Stepping Through Code

Once execution is paused at a breakpoint, you can execute your code one line at a time.

-   **Step Into (F8):** Executes the current line of code. If the line is a call to another procedure (a `Sub` or `Function`), the debugger will *step into* that procedure and continue debugging it line-by-line.

-   **Step Over (Shift + F8):** Executes the current line of code. If the line is a call to another procedure, the debugger will execute the *entire* procedure at once and then pause on the next line in the current procedure. This is useful when you know a procedure works correctly and you don't want to waste time stepping through it.

-   **Step Out (Ctrl + Shift + F8):** Executes the remaining lines of the current procedure and then pauses on the next line in the procedure that *called* it.

## 3. The Immediate Window (Ctrl + G)

This window is incredibly useful when your code is in break mode (paused).

-   **Print Values:** You can print the current value of any variable using `Debug.Print variableName` or by typing `? variableName` and pressing Enter.
-   **Test Code:** You can test a line of code. For example, type `? ActiveSheet.Name` to see the name of the active sheet.
-   **Change Values:** You can change the value of a variable on the fly. Type `myVariable = "New Value"` and press Enter.

## 4. The Locals Window

Go to `View` > `Locals Window` to display it. This window is a game-changer.

When your code is paused, the Locals Window **automatically displays every variable** that is currently in scope. It shows you their names, their current values, and their data types. As you step through your code with `F8`, you can watch the values in the Locals Window change, which makes it very easy to spot when something goes wrong.

### Example Debugging Session

```vba
Sub DebuggingExample()
    Dim counter As Integer
    Dim total As Long
    
    ' <<< SET A BREAKPOINT HERE (F9) >>>
    For counter = 1 To 5
        total = total + (counter * 2)
        Debug.Print "Counter is: " & counter & ", Total is: " & total
    Next counter
    
    MsgBox "The final total is: " & total
End Sub
```
1.  Set a breakpoint on the `For` loop line.
2.  Run the sub. It will pause.
3.  Open the Locals Window. You will see `counter` and `total` with their initial values (0).
4.  Press `F8` repeatedly. Watch how `counter` and `total` change their values with each iteration. This allows you to verify your logic step-by-step.
