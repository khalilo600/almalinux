# 74: Advanced SQL Topics: Subqueries and UNION

Beyond simple `SELECT`, `UPDATE`, and `DELETE` statements, SQL provides powerful constructs for asking more complex questions of your data. Two of the most useful are `UNION` queries and subqueries.

## `UNION` Queries

A `UNION` query combines the results of two or more `SELECT` queries into a single result set. It is used to merge rows from several tables or queries.

**Rules for `UNION`:**
-   Each `SELECT` statement must have the **same number of columns**.
-   The columns must be in the **same order**.
-   The data types of the columns must be **compatible**.

By default, `UNION` only returns **distinct** rows. If you want to include all duplicate rows, use `UNION ALL`.

### Example

Imagine you have two tables, `tblActiveCustomers` and `tblArchivedCustomers`, with similar structures. You want a single list of all customer names from both tables.

```sql
SELECT CompanyName, City, Country
FROM tblActiveCustomers

UNION

SELECT CompanyName, City, Country
FROM tblArchivedCustomers

ORDER BY CompanyName;
```

This will give you one continuous list of all customers, with any duplicates (a customer who might be in both tables) removed.

## Subqueries

A subquery (also called a subselect or inner query) is a `SELECT` statement that is nested inside another SQL statement.

### 1. Subquery in a `WHERE` Clause

This is the most common use. You can use a subquery to return a value or a list of values to be used in the `WHERE` clause of the outer query.

**Example:** Find all customers who have placed an order.

```sql
SELECT CustomerID, CompanyName
FROM tblCustomers
WHERE CustomerID IN (SELECT CustomerID FROM tblOrders);
```

-   The inner query `(SELECT CustomerID FROM tblOrders)` runs first. It generates a list of all `CustomerID`s that appear in the orders table.
-   The outer query then selects all customers whose `CustomerID` is **IN** that list.

### 2. Subquery as a Calculated Field

You can use a subquery in the `SELECT` list to return a single calculated value for each row of the outer query. This is often called a **correlated subquery** because the inner query depends on the outer query.

**Example:** Show a list of customers and, for each customer, calculate their total number of orders.

```sql
SELECT 
    CustomerID, 
    CompanyName, 
    (SELECT Count(*) FROM tblOrders WHERE CustomerID = C.CustomerID) AS OrderCount
FROM 
    tblCustomers AS C
ORDER BY 
    CompanyName;
```

-   For each customer `C` in the outer query, the inner query `(SELECT Count(*) ...)` is executed.
-   The `WHERE CustomerID = C.CustomerID` part is the correlation; it links the inner query to the current row of the outer query.
-   The result is a list of customers with a calculated `OrderCount` field next to each one.

These advanced techniques allow you to solve complex data retrieval problems in a single, powerful query rather than writing complex VBA recordset loops.
