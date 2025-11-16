# 60: Introduction to Unit Testing in Access

**Unit Testing** is the practice of writing small, automated tests for individual procedures (`Function` or `Sub`) to ensure they work correctly in isolation. Building a suite of these tests allows you to verify your application's logic, refactor code with confidence, and catch bugs early.

While Access doesn't have a built-in testing framework, you can adopt the principles manually or use third-party tools.

## The Arrange-Act-Assert Pattern

A good unit test follows this structure:
1.  **Arrange:** Set up all the inputs and conditions needed for the test. This might involve creating a recordset, setting a variable, or preparing data in a temporary table.
2.  **Act:** Call the single procedure you want to test.
3.  **Assert:** Check if the result of the `Act` step is what you expected. This is a simple `If/Then` check that logs a pass or fail.

## Manual Unit Testing Example

Let's say we have a public function in a standard module that we want to test.

**The Code to Test:**
```vba
' In a standard module named "modBusinessLogic"

Public Function GetDiscountRate(ByVal customerType As String, ByVal orderTotal As Currency) As Double
    If orderTotal >= 1000 Then
        GetDiscountRate = 0.15 ' 15% for large orders
    Else
        Select Case UCase(customerType)
            Case "GOLD": GetDiscountRate = 0.1
            Case "SILVER": GetDiscountRate = 0.05
            Case Else: GetDiscountRate = 0
        End Select
    End If
End Function
```

**The Test Module:**

Create a separate **standard module** named `Tests` to hold all your test procedures.

```vba
' In a standard module named "Tests"

Private Sub RunTest(ByVal testName As String, ByVal passed As Boolean)
    If passed Then
        Debug.Print "PASS: " & testName
    Else
        Debug.Print "FAIL: " & testName
    End If
End Sub

' --- Test Cases for GetDiscountRate ---

Public Sub Test_GetDiscountRate_GoldCustomer()
    ' Arrange
    Dim expected As Double: expected = 0.1
    ' Act
    Dim actual As Double: actual = GetDiscountRate("Gold", 500)
    ' Assert
    RunTest "Gold customer gets 10% discount", (actual = expected)
End Sub

Public Sub Test_GetDiscountRate_LargeOrderOverridesGold()
    ' Arrange
    Dim expected As Double: expected = 0.15
    ' Act
    Dim actual As Double: actual = GetDiscountRate("Gold", 1500)
    ' Assert
    RunTest "Large order gives 15% regardless of customer type", (actual = expected)
End Sub

Public Sub Test_GetDiscountRate_NewCustomer()
    ' Arrange
    Dim expected As Double: expected = 0
    ' Act
    Dim actual As Double: actual = GetDiscountRate("New", 100)
    ' Assert
    RunTest "New customer gets 0% discount", (actual = expected)
End Sub

' A single procedure to run all tests
Public Sub RunAllTests()
    Debug.Print "--- RUNNING ALL TESTS ---"
    Test_GetDiscountRate_GoldCustomer
    Test_GetDiscountRate_LargeOrderOverridesGold
    Test_GetDiscountRate_NewCustomer
    Debug.Print "--- TESTS COMPLETE ---"
End Sub
```

To run your tests, you just call `RunAllTests` from the Immediate Window. The output will show you which specific business rules are working and which are not.

## Using a Framework: Rubberduck

Manually creating the `RunTest` and `RunAllTests` procedures works, but it's cumbersome. A dedicated unit testing framework makes the process much easier.

-   **Rubberduck** is a popular, free, open-source add-in for the VBA editor.
-   It provides a proper Test Explorer window where you can see all your tests.
-   You can run one or all tests with the click of a button.
-   It provides a rich set of "Assertion" methods (e.g., `Assert.AreEqual`, `Assert.IsTrue`, `Assert.IsFalse`) that give you more detailed failure messages.

With Rubberduck, your test methods would look like this (notice you don't need the manual `RunTest` sub):

```vba
' In a test module recognized by Rubberduck

'@TestMethod
Public Sub GetDiscountRate_GoldCustomer()
    ' Arrange
    Dim expected As Double: expected = 0.1
    ' Act
    Dim actual As Double: actual = GetDiscountRate("Gold", 500)
    ' Assert
    Assert.AreEqual expected, actual, "Gold customer should get 10%"
End Sub
```

Adopting unit testing, whether manually or with a tool like Rubberduck, is a major step toward writing professional, reliable, and maintainable Access applications.
