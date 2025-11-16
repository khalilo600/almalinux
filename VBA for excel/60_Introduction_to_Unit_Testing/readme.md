# 60: Introduction to Unit Testing

**Unit Testing** is the process of writing small, automated tests for individual "units" of your code (typically a single `Function` or `Sub`) to verify that they work as expected.

The goal is to test each unit in isolation. By building a suite of these tests, you can:

-   Prove that your code works correctly under various conditions.
-   Quickly detect when a change you made has broken existing functionality (this is called a **regression**).
-   Refactor your code with confidence, knowing that your tests will tell you if you broke something.
-   Write better, more modular code, as code that is easy to test is generally well-designed.

## Unit Testing in VBA

VBA does not have a built-in testing framework like other modern languages. However, the community has created excellent tools to fill this gap.

The most popular and powerful tool for unit testing in VBA is the open-source **Rubberduck VBA** add-in.

**Disclaimer:** Rubberduck is a free, open-source, third-party project. You will need to search for, download, and install it separately.

## The Anatomy of a Unit Test

A unit test generally follows the **Arrange-Act-Assert** pattern:

1.  **Arrange:** Set up all the necessary preconditions and inputs. This might involve creating objects, setting variable values, or preparing data.
2.  **Act:** Execute the single unit of code (the function or sub) that you want to test.
3.  **Assert:** Check if the outcome of the `Act` step is what you expected. If the actual outcome matches the expected outcome, the test passes. Otherwise, it fails.

## Example: Testing a Simple Function

Let's say you have a simple function you want to test.

**The Code to Test:**
```vba
' In a Standard Module named "MyFunctions"

Public Function GetCommission(ByVal salesAmount As Double) As Double
    If salesAmount < 0 Then
        GetCommission = 0
    ElseIf salesAmount <= 1000 Then
        GetCommission = salesAmount * 0.1 ' 10% commission
    Else
        GetCommission = 100 + ((salesAmount - 1000) * 0.15) ' 10% on first 1000, 15% after
    End If
End Function
```

**The Unit Tests (using Rubberduck):**

Rubberduck allows you to create a special "Test Module". In this module, you write your test procedures.

```vba
' In a Test Module

'@TestModule
'@Folder("Tests.MyFunctions")

Private Assert As New Rubberduck.AssertClass

'@TestMethod
Public Sub GetCommission_ShouldReturnZero_ForNegativeSales()
    ' 1. Arrange
    Dim sales As Double
    sales = -500
    
    Dim expected As Double
    expected = 0
    
    ' 2. Act
    Dim actual As Double
    actual = MyFunctions.GetCommission(sales)
    
    ' 3. Assert
    Assert.AreEqual expected, actual, "Commission for negative sales should be 0."
End Sub

'@TestMethod
Public Sub GetCommission_ShouldReturn10Percent_ForSalesAtThreshold()
    ' Arrange
    Dim sales As Double: sales = 1000
    Dim expected As Double: expected = 100
    
    ' Act
    Dim actual As Double: actual = MyFunctions.GetCommission(sales)
    
    ' Assert
    Assert.AreEqual expected, actual, "Commission for 1000 should be 100."
End Sub

'@TestMethod
Public Sub GetCommission_ShouldCalculateTieredRate_ForSalesAboveThreshold()
    ' Arrange
    Dim sales As Double: sales = 2000
    Dim expected As Double: expected = 250 ' 100 (from first 1000) + 150 (from second 1000)
    
    ' Act
    Dim actual As Double: actual = MyFunctions.GetCommission(sales)
    
    ' Assert
    Assert.AreEqual expected, actual, "Commission for 2000 should be 250."
End Sub
```

### How it Works with Rubberduck

-   The `@TestModule` and `@TestMethod` annotations tell Rubberduck that this is a test module and these are runnable tests.
-   The `AssertClass` provides a set of assertion methods (like `AreEqual`, `IsTrue`, `IsFalse`, `IsError`) to perform the checks.
-   Rubberduck's "Test Explorer" window finds all these tests and lets you run them with a single click. It gives you a report of which tests passed and which failed.

Adopting unit testing is a major step towards writing professional, reliable, and maintainable VBA applications.
