# 44: Introduction to ADO and SQL

When you need to work with data from external databases (like Access, SQL Server, Oracle, etc.), you need a way for Excel to connect and communicate with them. In VBA, this is done using **ADO**.

## What is ADO?

**ADO** stands for **ActiveX Data Objects**. It is a programming interface from Microsoft that allows your VBA code to access and manipulate data from a wide variety of data sources.

ADO acts as a middle layer, providing a consistent set of objects for your code to use, regardless of what type of database you are connecting to.

## The Main ADO Objects

There are three primary objects you will almost always use when working with ADO:

1.  **`Connection` Object:**
    -   Represents the connection to the data source.
    -   You configure it with a **connection string**, which tells ADO what driver to use, where the database is located, and any login credentials.
    -   Its main methods are `.Open` and `.Close`.

2.  **`Command` Object:**
    -   Represents a query or a command that you want to execute against the database.
    -   You can use it to run action queries (like `INSERT`, `UPDATE`, `DELETE`) or to define more complex queries with parameters.

3.  **`Recordset` Object:**
    -   This is one of the most important objects. It represents the results of a query (a set of records).
    -   You can think of it as a virtual table in memory, with rows and columns.
    -   You can navigate through the records, read their values, and even edit them in some cases.
    -   Its main methods are `.Open`, `.Close`, `.MoveNext`, and properties like `.EOF` (End of File).

## What is SQL?

**SQL** stands for **Structured Query Language**. It is the standard language used to communicate with relational databases. You use SQL to tell the database what data you want to retrieve, modify, or delete.

When using ADO, you will write SQL statements and pass them to the database through the `Connection` or `Command` objects.

### Basic SQL Commands

-   **`SELECT`**: Retrieves data from one or more tables.
    -   `SELECT FirstName, LastName FROM Employees WHERE Country = 'USA';`

-   **`INSERT INTO`**: Adds a new record to a table.
    -   `INSERT INTO Employees (FirstName, LastName) VALUES ('John', 'Doe');`

-   **`UPDATE`**: Modifies existing records in a table.
    -   `UPDATE Employees SET LastName = 'Smith' WHERE EmployeeID = 5;`

-   **`DELETE FROM`**: Deletes records from a table.
    -   `DELETE FROM Employees WHERE EmployeeID = 5;`

## The Workflow

The typical workflow for getting data from a database using ADO and SQL is:

1.  Create a `Connection` object.
2.  Define a connection string and open the connection.
3.  Create a `Recordset` object.
4.  Define a SQL `SELECT` query string.
5.  Open the recordset by executing the query against the connection.
6.  Loop through the records in the recordset and process the data (e.g., write it to an Excel sheet).
7.  Close the recordset and the connection to release resources.

This process will be demonstrated in the following topics.
