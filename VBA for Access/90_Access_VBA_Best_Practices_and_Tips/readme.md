# 90: Access VBA Best Practices and Tips

This topic summarizes some of the most important best practices and conventions covered throughout this series. Adhering to these principles will make your code more professional, readable, robust, and maintainable.

## 1. Always Use `Option Explicit`

-   **What:** Place `Option Explicit` at the top of every single module.
-   **Why:** It forces you to declare all your variables with `Dim`. This prevents countless bugs caused by typos in variable names and improves performance.
-   **How:** In the VBE, go to `Tools > Options > Editor` and check **`Require Variable Declaration`**. This will automatically add `Option Explicit` to any new module you create.

## 2. Use a Consistent Naming Convention

-   **What:** Adopt a standard way of naming your variables, controls, and objects (see Topic 95 in the Excel series for a common standard, like Hungarian notation `strUserName`, `lngCount`).
-   **Why:** It makes your code self-documenting. You can tell a variable's data type just by looking at its name.

## 3. Split Your Database

-   **What:** Separate your database into a back-end (tables) and a front-end (forms, code, reports).
-   **Why:** This is essential for multi-user environments, improves performance, and makes it vastly easier to deploy updates to your application.

## 4. Use `db.Execute` with `dbFailOnError`

-   **What:** When running `UPDATE`, `DELETE`, or `INSERT` SQL statements, use `CurrentDb.Execute strSQL, dbFailOnError`.
-   **Why:** It's faster than `DoCmd.RunSQL`, doesn't trigger confirmation prompts, and the `dbFailOnError` option ensures that the entire operation is rolled back if any single record causes an error, thus protecting your data integrity.

## 5. Use Parameters for SQL Queries

-   **What:** When building SQL strings with user input, use a `QueryDef` or `ADODB.Command` object with parameters instead of concatenating the user's input directly into the string.
-   **Why:** It prevents syntax errors with text and dates, and critically, it prevents SQL injection security vulnerabilities.

## 6. Implement a Global Error Handler

-   **What:** Create a standard error handling block in every procedure. Have this block call a global logging function or class to write detailed error information to a table or text file.
-   **Why:** It prevents your application from crashing, provides a better user experience, and gives you the information you need to debug problems that happen on your users' machines.

## 7. Comment Your Code (The "Why", Not the "What")

-   **What:** Write comments that explain the purpose and reasoning behind your code, especially for complex or non-obvious sections.
-   **Why:** Code tells you *how* it works, but comments tell you *why* it works that way. This is invaluable for future maintenance.

## 8. Use `Me` and `RecordsetClone`

-   **What:** When writing code inside a form module, always use `Me` to refer to the form and its controls. When you need to search or loop through the form's data without disturbing the UI, use `Me.RecordsetClone`.
-   **Why:** `Me` is efficient and unambiguous. `RecordsetClone` is fast and prevents the user's screen from jumping around as you iterate through records in the background.

## 9. Centralize Your Logic

-   **What:** Avoid scattering the same business logic across multiple button clicks and form events. Move reusable logic into `Public` functions in standard modules or into methods in class modules.
-   **Why:** It makes your application much easier to update. If a business rule changes, you only have to change it in one place.

## 10. Compile and Create an ACCDE

-   **What:** Before deploying, compile your code (`Debug > Compile`) and save the front-end as an `.accde` file.
-   **Why:** This protects your code and design from being changed and results in a smaller, faster application.
