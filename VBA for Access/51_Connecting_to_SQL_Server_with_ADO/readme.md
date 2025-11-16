# 51: Connecting to SQL Server with ADO

For applications that require more power, security, and scalability than the Access database engine can provide, **Microsoft SQL Server** is the standard next step. You can continue to use your Access application as the front-end, but you connect it to the data stored in a SQL Server back-end.

To do this, you must use **ADO (ActiveX Data Objects)**, as DAO is not designed to connect to SQL Server.

## Setting the Reference

1.  In the VBE, go to `Tools > References...`.
2.  Find and check the box for the highest version of **`Microsoft ActiveX Data Objects X.X Library`** that you have available.

## The Connection String

The connection string is the key to connecting to SQL Server. It tells ADO what driver to use, the name of the server, the name of the database, and how to authenticate.

### Using Windows Authentication (Trusted Connection)

This is the preferred method in a corporate environment where users are already logged into a Windows domain.

```vb.net
Provider=SQLOLEDB;
Server=MyServerName\MyInstanceName;
Database=MyDatabaseName;
Trusted_Connection=Yes;
```

-   **`Server`**: The name or IP address of the SQL Server. If it's a named instance, you use `ServerName\InstanceName`.
-   **`Database`**: The name of the specific database on the server.
-   **`Trusted_Connection=Yes`**: Tells the server to use the current user's Windows login credentials.

### Using SQL Server Authentication

This method uses a specific username and password that is created and managed within SQL Server itself.

```vb.net
Provider=SQLOLEDB;
Server=MyServerName;
Database=MyDatabaseName;
User Id=MyUserName;
Password=MyPassword;
```

## Example: Testing the Connection

This function attempts to open a connection to a SQL Server database and returns `True` if successful.

```vba
' Requires reference to ADO library

Function TestSqlServerConnection() As Boolean
    Dim conn As ADODB.Connection
    Dim connString As String
    
    On Error GoTo ErrorHandler
    
    Set conn = New ADODB.Connection
    
    ' Build the connection string (using Windows Authentication)
    connString = "Provider=SQLOLEDB;" & _
                 "Server=MyServer\SQLEXPRESS;" & _
                 "Database=Northwind;" & _
                 "Trusted_Connection=Yes;"
                 
    ' Set a short timeout in case the server is not available
    conn.ConnectionTimeout = 5
    
    ' Open the connection
    conn.Open connString
    
    ' Check the state
    If conn.State = adStateOpen Then
        TestSqlServerConnection = True
        MsgBox "Successfully connected to SQL Server!"
        conn.Close
    Else
        TestSqlServerConnection = False
    End If

CleanUp:
    Set conn = Nothing
    Exit Function

ErrorHandler:
    MsgBox "Connection Failed!" & vbCrLf & _
           "Error #: " & Err.Number & vbCrLf & _
           "Description: " & Err.Description, vbCritical
    TestSqlServerConnection = False
    Resume CleanUp
End Function
```

Once you have a successful connection, you can use this `conn` object to open ADO recordsets or execute commands, just as you would with an Access back-end, but now you are leveraging the power and security of SQL Server.
