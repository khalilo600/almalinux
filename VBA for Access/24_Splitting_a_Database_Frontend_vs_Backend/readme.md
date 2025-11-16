# 24: Splitting a Database (Front-End vs. Back-End)

Splitting a database is the process of separating it into two files:

1.  **The Back-End (BE):** This file contains only the **tables** and the relationships between them. It holds all the data.
2.  **The Front-End (FE):** This file contains everything else: **queries, forms, reports, macros, and VBA modules**. It contains the application's user interface and logic. The tables in the front-end are not real tables; they are **linked tables** that point to the back-end file.

Splitting a database is arguably the **single most important step** in moving from a single-file prototype to a professional, multi-user application.

## Why is Splitting so Important?

-   **Multi-User Capability:** This is the primary reason. The back-end file is placed on a shared network drive. Each user gets their own personal copy of the front-end file on their local computer. All users share the same data (in the BE), but they are not sharing the same application file. This dramatically reduces network traffic, prevents corruption, and allows multiple people to work simultaneously.

-   **Maintainability and Updates:** When you need to update a form, a report, or your VBA code, you only need to update the front-end file. You can then distribute the new front-end to all your users without ever touching the data in the back-end.

-   **Performance:** Because the application objects (forms, reports, code) are loaded from the user's local machine instead of across the network, the application feels much faster and more responsive.

-   **Security and Stability:** It separates your application logic from your data. This reduces the risk of the data file becoming corrupted if a user's front-end file crashes.

## How to Split a Database

Access has a built-in tool to do this for you.

1.  **Backup First!** Always make a backup of your database file before you begin.
2.  Open your database.
3.  Go to the `Database Tools` tab on the ribbon.
4.  In the `Move Data` group, click on **`Access Database`**.
5.  This will launch the **Database Splitter Wizard**.
6.  Click `Split Database`.
7.  The wizard will prompt you to create the back-end file. Give it a name (e.g., `MyDatabase_BE.accdb`) and save it in a secure, shared network location.

When the wizard is finished, it will have:
-   Created a new back-end file with all your tables.
-   Converted the tables in your original file (which is now the front-end) into linked tables. You can tell them by the arrow icon next to their name in the Navigation Pane.

## Managing Linked Tables

If you move the back-end file, the links in the front-end will break. To fix this, you can use the **Linked Table Manager**.

-   Go to the `Database Tools` tab and click `Linked Table Manager`.
-   You can select the tables whose links are broken and point them to the new location of the back-end file.

You can also automate this process with VBA, creating a function that runs on startup to check if the links are valid and, if not, prompts the user to find the back-end file.

**Conclusion:** You should plan to split your database from the very beginning of any serious project. It is the foundation of a professional Access application.
