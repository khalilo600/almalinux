# 64: Conditional Compilation in VBA

**Conditional Compilation** allows you to selectively include or exclude blocks of your VBA code when your project is compiled. This is controlled by special `#` directives.

This is not the same as a standard `If...Then...Else` statement, which is evaluated at runtime. Conditional compilation happens *before* the code runs, and the excluded blocks are not even included in the compiled program.

## Why Use Conditional Compilation?

1.  **32-bit vs. 64-bit Compatibility:** This is the most important and common use. API declarations are different for 32-bit and 64-bit versions of Office. You must use conditional compilation to provide the correct `Declare` statement for the user's environment.

2.  **Debugging Code:** You can include extensive debugging code (like `Debug.Print` statements or test procedures) that is only compiled when you are in "debug mode" and is automatically excluded from the final version you send to users.

## The Syntax

`#If [Expression] Then`
`   ' Code to be included if Expression is True`
`#ElseIf [Another Expression] Then`
`   ' Optional block`
`#Else`
`   ' Optional block`
`#End If`

## Built-in Compiler Constants

VBA provides several built-in constants you can use in your expressions:

-   **`VBA7`**: Is `True` if the code is running in the modern VBA version 7 editor (Office 2010 and newer). This is the primary check for 32/64-bit compatibility.
-   **`Win64`**: Is `True` if running in 64-bit Office.
-   **`Win32`**: Is `True` if running in 32-bit Office.
-   **`Win16`**: (Obsolete)

### Example: API Declaration

This is the standard template for declaring an API function to be compatible with all versions.

```vba
#If VBA7 Then
    ' This code is for Office 2010 and newer
    ' It uses PtrSafe, which is required for 64-bit
    Public Declare PtrSafe Sub Sleep Lib "kernel32" (ByVal dwMilliseconds As Long)
#Else
    ' This is the legacy declaration for Office 2007 and older
    Public Declare Sub Sleep Lib "kernel32" (ByVal dwMilliseconds As Long)
#End If
```

## Custom Compiler Constants

You can define your own constants using the `#Const` directive. This is most often used to create a debugging flag.

**Defining the Constant:**
Place this at the very top of a module.

`#Const DEBUG_MODE = True`

**Using the Constant:**
Now you can use this constant in `#If` blocks throughout your application.

```vba
Public Sub MyProcedure()
    #If DEBUG_MODE Then
        Debug.Print "Entering MyProcedure at " & Now()
        ' You could also call a detailed logging function here
    #End If
    
    ' ... main procedure code ...
    
    Dim x As Long
    x = 100
    
    #If DEBUG_MODE Then
        Debug.Print "The value of x is " & x
    #End If
    
    ' ... more code ...
End Sub
```

### The Workflow

1.  During development, you set `#Const DEBUG_MODE = True`. All your debugging code will be active.
2.  When you are ready to create the final version for your users, you simply change the line to `#Const DEBUG_MODE = False` (or comment it out).
3.  When you recompile the project (or create an `.accde`), all the code inside the `#If DEBUG_MODE` blocks is completely stripped out. It doesn't just not run; it doesn't even exist in the final compiled code, making your application smaller and slightly faster.
