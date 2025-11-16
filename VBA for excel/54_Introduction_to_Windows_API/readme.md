# 54: Introduction to Windows API

The **Windows API** (Application Programming Interface) is a massive library of functions built into the Windows operating system itself. These functions provide low-level control over the OS, allowing you to perform tasks that are impossible with VBA alone.

By "declaring" these API functions in your VBA code, you can call them just like any other function.

**Warning:** Calling the Windows API can be powerful but also dangerous. You are operating outside of VBA's safety net. An incorrect declaration or a bad argument can crash Excel without warning. Use with caution!

## The `Declare` Statement

To use an API function, you must first declare it at the top of a standard module. The declaration tells VBA the name of the function, which system library (`.dll` file) it lives in, its arguments, and what it returns.

### 32-bit vs. 64-bit Office

Modern versions of Office can be installed as either 32-bit or 64-bit applications. The declaration syntax is different for each. To make your code work on both, you must use conditional compilation.

-   `VBA7`: A built-in constant that is `True` if you are using the modern VBA version 7 (Excel 2010+).
-   `Win64`: A built-in constant that is `True` if you are running on 64-bit Office.
-   `PtrSafe`: A keyword that indicates the `Declare` statement is safe for 64-bit Office. It is **required** on 64-bit and optional on 32-bit.
-   `LongPtr`: A special data type that correctly resolves to a 4-byte `Long` on 32-bit systems and an 8-byte `LongLong` on 64-bit systems. Use this for pointers and handles.

## The Universal `Declare` Syntax

This is the standard, modern template for declaring an API function so that it works on all recent versions of Excel.

```vba
' Use conditional compilation to handle 32-bit vs 64-bit
#If VBA7 Then
    ' Modern declaration for Excel 2010+
    Public Declare PtrSafe Function FunctionName Lib "LibraryName" (
        ByVal arg1 As DataType, 
        ByVal arg2 As DataType
    ) As ReturnType
#Else
    ' Legacy declaration for Excel 2007 and older
    Public Declare Function FunctionName Lib "LibraryName" (
        ByVal arg1 As DataType, 
        ByVal arg2 As DataType
    ) As ReturnType
#End If
```

### Key Parts of the Declaration

-   `Declare`: The keyword that starts the declaration.
-   `PtrSafe`: Makes the declaration 64-bit compatible.
-   `Function` or `Sub`: Whether the API call returns a value or not.
-   `FunctionName`: The name of the function as you will call it in VBA.
-   `Lib "LibraryName"`: Specifies which Windows DLL contains the function. Common libraries are `"kernel32"`, `"user32"`, and `"gdi32"`.
-   `Alias "AliasName"`: (Optional) The real name of the function in the DLL. Sometimes the function name contains characters that are illegal in VBA, or you want to give it a more friendly name. Many API functions have two versions: an ANSI version (ending in `A`) and a Unicode version (ending in `W`). VBA uses Unicode internally, but often the `A` version is easier to work with for simple strings.
    -   Example: `Alias "GetUserNameA"`
-   **Arguments:** The list of parameters the function expects. You must get the data types exactly right. `ByVal` means you are passing a copy of the value, while `ByRef` means you are passing a pointer to the value. Most API arguments are `ByVal`.

In the next topic, we will see a practical example of declaring and using a simple API function.
