# 50: Application Security and Passwords

Securing your Access application involves several layers, from protecting your code and design to controlling access to the data itself.

## 1. Creating an ACCDE File

This is the most fundamental step for securing your front-end application (see Topic 40).

-   Go to `File > Save As > Make ACCDE`.
-   This compiles your VBA code and removes the source, making it unviewable.
-   It prevents users from opening any object (form, report, module) in Design View.
-   This protects your intellectual property and prevents users from accidentally (or intentionally) breaking the application's design and logic.

## 2. Setting a Database Password

You can set a password that is required to open the database file itself. This encrypts the database.

**How to Set It:**
1.  Open the database file in **Exclusive Mode**. To do this, go to `File > Open`, browse for your file, but instead of clicking the `Open` button, click the dropdown arrow next to it and select `Open Exclusive`.
2.  Go to `File > Info`.
3.  Click the **`Encrypt with Password`** button.
4.  Enter and verify your password.

**Important Considerations:**
-   If you lose the password, you lose your database. There is no recovery.
-   This password protects the `.accdb` file from being opened by an unauthorized person. 
-   When using a split database, you typically only encrypt the **back-end** data file. The front-end does not need a password, as it contains no data. The connection strings in your front-end will need to include the password to link to the back-end tables.

**Connection String with a Password:**
```vb.net
Provider=Microsoft.ACE.OLEDB.12.0;
Data Source=C:\path\to\My_BE.accdb;
Jet OLEDB:Database Password=MyDbPassword;
```

## 3. Hiding Objects

You can hide objects like tables and queries from the default Navigation Pane to prevent users from directly opening them.

1.  Right-click the object in the Navigation Pane.
2.  Choose `Object Properties` or `Table Properties`.
3.  Check the **`Hidden`** attribute.

To see hidden objects, you must go to the Navigation Pane's options (right-click the header) and check `Show Hidden Objects`.

This provides a light layer of security by obscurity.

## 4. Disabling Special Keys and the Navigation Pane

As mentioned in the deployment topic, you should always configure the startup options for your front-end file.

Go to `File > Options > Current Database`:
-   **Uncheck `Use Access Special Keys`**: This disables `F11` (which shows/hides the Navigation Pane) and `Ctrl+Break` (which can interrupt VBA code).
-   **Uncheck `Display Navigation Pane`**: This hides the Navigation Pane by default when the application starts.

These two options are very effective at preventing users from getting "behind the scenes" of your application and only allowing them to interact with the forms and reports you have designed.

## 5. User-Level Security (Legacy)

Older Access formats (`.mdb`) had a complex feature called User-Level Security (ULS) where you could define users and groups and grant specific permissions (read, write, delete) on individual objects. 

**This feature has been completely removed from the modern `.accdb` format.**

For modern, robust security, the recommended approach is to move your back-end data to a true database server like **SQL Server**. SQL Server has a comprehensive security model that allows you to manage user logins and grant granular permissions on tables, views, and stored procedures. Your Access front-end would then connect to SQL Server, and the security would be enforced by the server.

