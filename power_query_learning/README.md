# Power Query Learning Path

This repository contains an extensive learning plan for mastering Power Query, from fundamental concepts to advanced data transformation techniques. It's designed to guide you through various aspects of Power Query, enabling you to efficiently clean, shape, and integrate data for analysis and reporting.

## Table of Contents

*   [Phase 1: Power Query Fundamentals](#phase-1-power-query-fundamentals-getting-started)
    *   [Introduction to Power Query](#introduction-to-power-query)
    *   [The Power Query Editor Interface](#the-power-query-editor-interface)
    *   [Connecting to Data Sources](#connecting-to-data-sources)
    *   [Basic Data Transformations](#basic-data-transformations)
*   [Phase 2: Data Cleaning and Shaping](#phase-2-data-cleaning-and-shaping-making-data-usable)
    *   [Text Transformations](#text-transformations)
    *   [Number Transformations](#number-transformations)
    *   [Date & Time Transformations](#date--time-transformations)
    *   [Structuring Data](#structuring-data)
*   [Phase 3: Combining and Extending Data](#phase-3-combining-and-extending-data-building-relationships)
    *   [Merging Queries](#merging-queries)
    *   [Appending Queries](#appending-queries)
    *   [Adding Custom Columns](#adding-custom-columns)
    *   [Invoking Custom Functions (Introduction)](#invoking-custom-functions-introduction)
*   [Phase 4: Advanced Concepts and M Language](#phase-4-advanced-concepts-and-m-language-mastering-power-query)
    *   [Deep Dive into the M Language](#deep-dive-into-the-m-language)
    *   [Parameters](#parameters)
    *   [Creating Custom Functions](#creating-custom-functions)
    *   [Query Dependencies](#query-dependencies)
    *   [Performance Optimization](#performance-optimization)
*   [Phase 5: Integration and Best Practices](#phase-5-integration-and-best-practices-deployment-and-maintenance)
    *   [Loading Data](#loading-data)
    *   [Refreshing Data](#refreshing-data)
    *   [Error Handling](#error-handling)
    *   [Best Practices](#best-practices)
*   [Sample Dataset](#sample-dataset)

---

## Phase 1: Power Query Fundamentals (Getting Started)

This phase introduces you to the core concepts of Power Query, its interface, how to connect to various data sources, and perform basic data manipulations.

### Introduction to Power Query

*   **Explanation:** Power Query is a data connection technology that enables you to discover, connect, combine, and refine data from various sources. It's an ETL (Extract, Transform, Load) tool integrated into Excel and Power BI, designed to automate data preparation tasks.
*   **Instructions:**
    1.  Understand its purpose: data acquisition, cleaning, and transformation.
    2.  Identify its presence in Excel (Data tab -> Get & Transform Data) and Power BI Desktop (Home tab -> Get Data).

### The Power Query Editor Interface

*   **Explanation:** The Power Query Editor is the primary interface where you perform all your data transformations. It consists of several key areas: the Ribbon (for commands), Queries Pane (lists all queries), Data Preview Pane (shows data), and Query Settings Pane (records "Applied Steps" and query properties).
*   **Instructions:**
    1.  Open the Power Query Editor (e.g., by connecting to a data source and clicking "Transform Data").
    2.  Familiarize yourself with each pane and its function.
    3.  Observe how each action you take in the editor adds a step to the "Applied Steps" list.

### Connecting to Data Sources

*   **Explanation:** Power Query can connect to a vast array of data sources, from simple files to complex databases and web services. This step is about bringing your raw data into the Power Query Editor.
*   **Instructions:**
    1.  **Files:** Practice connecting to an Excel Workbook, a CSV file (like `sales_data.csv`), and an entire Folder (to combine multiple files of the same type).
    2.  **Databases (Optional):** If you have access, try connecting to a SQL Server or Access database.
    3.  **Web:** Use "Get Data" -> "From Web" to extract a table from a public website (e.g., a Wikipedia page with tabular data).

### Basic Data Transformations

*   **Explanation:** These are the foundational operations to quickly clean and prepare your data. They include managing rows and columns, setting correct data types, and basic filtering/sorting.
*   **Instructions:**
    1.  **Rows:** Load `sales_data.csv`. Experiment with "Remove Rows" (Top, Bottom, Duplicates, Blanks, Errors).
    2.  **Columns:** Use "Choose Columns" to select only `OrderID`, `OrderDate`, `Region`, `Product`, `Units`, `TotalSales`. Then, "Remove Other Columns".
    3.  **Headers:** Ensure the first row is promoted to headers using "Use First Row as Headers".
    4.  **Data Types:** Verify and correct data types for `OrderID` (Whole Number), `OrderDate` (Date), `Units` (Whole Number), `TotalSales` (Decimal Number).
    5.  **Sorting & Filtering:** Sort the data by `OrderDate` (Ascending). Filter `Region` to show only "East" and "West".

---

## Phase 2: Data Cleaning and Shaping (Making Data Usable)

This phase focuses on more specific transformations to refine your data, including manipulating text, numbers, dates, and restructuring tables.

### Text Transformations

*   **Explanation:** Text data often requires cleaning and reformatting. Power Query provides powerful tools to split, merge, and format text columns.
*   **Instructions:**
    1.  **Split Column:** Load `sales_data.csv`. If `Product` and `CustomerSegment` were combined (e.g., "Laptop-Corporate"), use "Split Column" by delimiter "-" to separate them.
    2.  **Merge Columns:** Select `Region` and `Product` columns. Use "Merge Columns" to create a new column like "Region_Product".
    3.  **Format:** Select the `Product` column. Use "Format" options like "Uppercase", "Lowercase", "Capitalize Each Word", "Trim", and "Clean".
    4.  **Extract:** From a hypothetical `ProductCode` column (e.g., "LAP-001-EAST"), use "Extract" to get "Text Before Delimiter" ("-") to get "LAP".

### Number Transformations

*   **Explanation:** Numerical data often needs calculations or specific formatting. Power Query offers a range of mathematical and statistical operations.
*   **Instructions:**
    1.  **Standard:** Load `sales_data.csv`. Create a new column by selecting `Units` and `UnitPrice`, then "Add Column" -> "Standard" -> "Multiply" to verify `TotalSales`.
    2.  **Rounding:** If `UnitPrice` had decimals, use "Round" to round to 2 decimal places.
    3.  **Information:** Add a custom column to check if `Units` is an even number using `Number.IsEven([Units])`.

### Date & Time Transformations

*   **Explanation:** Date and time fields are crucial for time-based analysis. Power Query can extract various components and perform calculations.
*   **Instructions:**
    1.  **Date Components:** Load `sales_data.csv`. Select `OrderDate`. Use "Add Column" -> "Date" to extract "Year", "Month", "Day", "Day of Week Name", "Week of Year".
    2.  **Age:** If you had a `BirthDate` column, you could calculate age using "Date" -> "Age".
    3.  **Start/End:** Extract "Start of Month" or "End of Year" from `OrderDate`.

### Structuring Data

*   **Explanation:** Reshaping your data is often necessary for proper analysis and reporting. Pivoting and unpivoting are fundamental operations here.
*   **Instructions:**
    1.  **Unpivot Columns:** Imagine `sales_data.csv` had columns like `Sales_Jan`, `Sales_Feb`, `Sales_Mar`. Select these columns, then "Transform" -> "Unpivot Columns" to convert them into two columns: "Attribute" (Month Name) and "Value" (Sales Amount). This is critical for data modeling.
    2.  **Pivot Column:** If you had a `Month` column and a `Sales` column, you could "Pivot Column" on `Month` using `Sales` as values to create columns for each month.
    3.  **Fill Down/Up:** Create a table with some blank cells in a column. Use "Fill" -> "Down" or "Up" to propagate values.
    4.  **Transpose:** Experiment with "Transpose" to swap rows and columns (use with caution, often results in unstructured data).

---

## Phase 3: Combining and Extending Data (Building Relationships)

This phase covers how to combine multiple queries (tables) using merge and append operations, and how to create new columns with custom logic.

### Merging Queries

*   **Explanation:** Merging (joining) queries allows you to combine columns from two different tables based on a common key. This is essential for creating a unified dataset from related information.
*   **Instructions:**
    1.  Create a second small CSV file (e.g., `product_details.csv`) with `Product` and `Category` columns.
    2.  Load both `sales_data.csv` and `product_details.csv` into Power Query.
    3.  Use "Merge Queries" (as New) to join `sales_data` with `product_details` on the `Product` column.
    4.  Experiment with different "Join Kinds" (Left Outer, Inner, Full Outer) to understand their effects.

### Appending Queries

*   **Explanation:** Appending queries stacks rows from two or more tables on top of each other. This is useful when you have data from different periods or sources with the same structure.
*   **Instructions:**
    1.  Create a second `sales_data_Q2.csv` file with the same column structure as `sales_data.csv` but with different dates/data.
    2.  Load both `sales_data.csv` and `sales_data_Q2.csv` into Power Query.
    3.  Use "Append Queries" (as New) to combine them into a single `All_Sales` query.

### Adding Custom Columns

*   **Explanation:** Custom columns allow you to create new data fields using Power Query's M language, enabling calculations, conditional logic, and more complex transformations.
*   **Instructions:**
    1.  **Simple Calculation:** Load `sales_data.csv`. Add a "Custom Column" named `Profit` with the formula `[TotalSales] * 0.25` (assuming 25% profit margin).
    2.  **Conditional Logic:** Add a "Conditional Column" named `HighValueOrder`. Set it to "Yes" if `TotalSales` is greater than 500, otherwise "No".
    3.  **Index Column:** Add an "Index Column" to assign a unique sequential number to each row.

### Invoking Custom Functions (Introduction)

*   **Explanation:** While not creating a full function yet, understand that Power Query allows you to define reusable blocks of M code as functions. These can be invoked on columns or tables to apply complex logic consistently.
*   **Instructions:**
    1.  Recognize the "Invoke Custom Function" option in the "Add Column" tab. Understand that this is where you would use functions created in Phase 4.

---

## Phase 4: Advanced Concepts and M Language (Mastering Power Query)

This phase delves into the underlying M language, parameters for dynamic queries, creating reusable functions, and optimizing query performance.

### Deep Dive into the M Language

*   **Explanation:** The M language is the functional programming language behind Power Query. Understanding its syntax and common functions allows for more complex and precise data transformations.
*   **Instructions:**
    1.  **`let` and `in`:** For any query, go to "View" tab -> "Advanced Editor". Observe the `let ... in ...` structure. The `let` block defines steps, and `in` specifies the final output.
    2.  **M Data Structures:** Learn about `List.`, `Record.`, and `Table.` functions. For example, `Table.AddColumn` adds a column, `List.Sum` sums a list.
    3.  **Common Functions:** Research and experiment with functions like `Table.TransformColumns`, `Text.Contains`, `Date.AddDays`, `List.Distinct`.
    4.  **Error Handling:** Practice using `try ... otherwise ...` in a custom column to handle potential errors gracefully (e.g., division by zero).

### Parameters

*   **Explanation:** Parameters make your queries dynamic and reusable. Instead of hardcoding values (like file paths or filter criteria), you can define parameters that users can easily change.
*   **Instructions:**
    1.  **Create a Parameter:** Go to "Home" tab -> "Manage Parameters" -> "New Parameter". Create a parameter named `FilePath` of type `Text`.
    2.  **Use Parameter:** Modify your `sales_data.csv` source step in the Advanced Editor to use `FilePath` instead of the hardcoded path.
    3.  **Dynamic Filtering:** Create another parameter `MinSales` (Type: Decimal Number). Use this parameter in a filter step for the `TotalSales` column.

### Creating Custom Functions

*   **Explanation:** Custom functions allow you to encapsulate a series of transformation steps into a reusable function. This is powerful for applying the same logic across multiple queries or columns.
*   **Instructions:**
    1.  **Function from Query:** Create a simple query that takes a table, filters it by `Region`, and returns the filtered table.
    2.  **Convert to Function:** Right-click the query in the Queries Pane and select "Create Function". Define the parameter (e.g., `RegionName` as Text).
    3.  **Invoke Function:** Use this custom function on different tables or within other queries, passing different `RegionName` values.

### Query Dependencies

*   **Explanation:** Understanding query dependencies helps you manage complex data models. It shows how queries are linked and which queries rely on the output of others.
*   **Instructions:**
    1.  Go to "View" tab -> "Query Dependencies".
    2.  Observe the graphical representation of how your queries (e.g., `sales_data`, `product_details`, `Merged Sales`) are connected. Understand the flow of data.

### Performance Optimization

*   **Explanation:** Optimizing your queries ensures faster data loading and refresh times. Key concepts include query folding and efficient step ordering.
*   **Instructions:**
    1.  **Query Folding:** Understand that Power Query tries to translate your steps back into the source database's native query language (e.g., SQL). Observe the "View Native Query" option (if available for your source) to see if folding is occurring.
    2.  **Order of Operations:** Experiment with changing the order of steps (e.g., filtering early vs. filtering late) and observe the impact on performance (though this might be subtle with small datasets).
    3.  **Remove Unnecessary Steps:** Review your "Applied Steps" and remove any redundant or inefficient steps.

---

## Phase 5: Integration and Best Practices (Deployment and Maintenance)

This final phase covers how to load your transformed data, refresh it, handle errors, and follow best practices for maintainable Power Query solutions.

### Loading Data

*   **Explanation:** After transforming your data, you need to load it to its destination, whether that's an Excel sheet or a Power BI data model.
*   **Instructions:**
    1.  **Load to Excel:** From the Power Query Editor, click "Close & Load" -> "Close & Load To...". Choose to load as a "Table" on a new worksheet, or "Only Create Connection" (useful for data models).
    2.  **Load to Power BI:** In Power BI Desktop, after transforming, click "Close & Apply". The data will be loaded into the Power BI data model, ready for visualization.

### Refreshing Data

*   **Explanation:** Data is dynamic. You'll need to refresh your queries to pull in the latest information from your sources.
*   **Instructions:**
    1.  **Manual Refresh:** In Excel, go to "Data" tab -> "Refresh All". In Power BI, click the "Refresh" button on the Home tab.
    2.  **Understand Scheduled Refresh:** (Conceptual for Power BI Service) Learn that in Power BI Service, you can schedule automatic refreshes for your datasets.

### Error Handling

*   **Explanation:** Data is rarely perfect. Power Query provides mechanisms to identify and handle errors gracefully, preventing your queries from failing.
*   **Instructions:**
    1.  **Identify Errors:** Introduce an intentional error in your `sales_data.csv` (e.g., put "N/A" in a `Units` column). Refresh the query and observe the error.
    2.  **Replace Errors:** Right-click the column with errors, select "Replace Errors", and replace them with `null` or `0`.
    3.  **Remove Errors:** Alternatively, use "Remove Rows" -> "Remove Errors" to discard rows with errors.

### Best Practices

*   **Explanation:** Following best practices ensures your Power Query solutions are readable, maintainable, and efficient.
*   **Instructions:**
    1.  **Naming Conventions:** Adopt consistent naming for queries (e.g., `Dim_Products`, `Fact_Sales`), columns, and steps.
    2.  **Documentation:** Add descriptive names to your "Applied Steps" in the Query Settings Pane. For complex M code, add comments using `//`.
    3.  **Organizing Queries:** Group related queries into folders within the Queries Pane (right-click -> "Move to Group").
    4.  **Security:** Be aware of where your data sources are located and how credentials are managed, especially for shared reports.

---

## Sample Datasets

This directory (`/home/nk/power_query_learning/`) contains several CSV files designed for different levels of Power Query practice:

### 1. `sales_data.csv` (Beginner)

*   **Description:** Basic sales transaction data with OrderID, OrderDate, Region, Product, Units, UnitPrice, TotalSales, CustomerSegment, and DiscountApplied.
*   **Challenges:** Basic data type conversion, filtering, sorting, column selection, simple calculations.
*   **How to use:**
    1.  Open Excel or Power BI Desktop.
    2.  Connect to data from a Text/CSV file.
    3.  Navigate to the `sales_data.csv` file.
    4.  Click "Transform Data" to open the Power Query Editor and begin your learning journey!

### 2. `customer_transactions.csv` (Intermediate)

*   **Description:** Contains customer IDs, names, regions, and monthly sales figures (e.g., `Jan_2024_Sales`, `Feb_2024_Sales`) across multiple columns.
*   **Challenges:**
    *   **Unpivoting:** Transform monthly sales columns into a single "Month" column and a "Sales Amount" column.
    *   **Merging:** Potentially merge with other customer detail tables (if you create one).
    *   **Conditional Logic:** Create a column to categorize customers based on total sales.
    *   **Calculations:** Calculate total sales per customer or average monthly sales.

### 3. `product_catalog.csv` (Intermediate)

*   **Description:** Product details including `ProductID`, `ProductName`, `Category`, `SubCategory`, `Supplier`, `Weight_kg`, and `LaunchDate`. Contains some inconsistencies like extra spaces in product names and varied product naming conventions.
*   **Challenges:**
    *   **Text Cleaning:** Use `Trim`, `Clean`, `Replace Values` to standardize `ProductName`.
    *   **Conditional Categorization:** Create a new `ProductType` column based on `Category` or `SubCategory` (e.g., "Computer Hardware" for "Electronics" and "Computers").
    *   **Date Transformations:** Extract year or month from `LaunchDate`.
    *   **Merging:** Merge with sales data (e.g., `sales_data.csv`) using `ProductID` to enrich sales records.

### 4. `web_logs.csv` (Advanced)

*   **Description:** Simulated web server logs with `Timestamp`, `UserAgent`, `URL`, `StatusCode`, and `ResponseTime_ms`. Includes varied `UserAgent` strings, different `StatusCode` values (including errors), and complex `URL` structures.
*   **Challenges:**
    *   **Advanced Text Parsing:** Extract browser, operating system, and device type from `UserAgent` using `Text.Contains`, `Text.BetweenDelimiters`, or `Text.AfterDelimiter`.
    *   **URL Parsing:** Split `URL` into components like domain, path, and query parameters.
    *   **Date/Time Manipulation:** Convert `Timestamp` to a proper datetime format and extract components like hour of day, day of week.
    *   **Error Handling:** Identify and handle rows with `StatusCode` indicating errors (e.g., 4xx, 5xx).
    *   **Custom Columns with M:** Write complex M expressions to categorize requests (e.g., "Successful", "Client Error", "Server Error") or analyze response times.
    *   **Performance Analysis:** Calculate average response times per URL or status code.

