# 20 Connecting to Databases

PHP can connect to and manipulate databases. MySQL is the most popular database system used with PHP.

There are two main ways to connect to a MySQL database with PHP:

*   **MySQLi (MySQL Improved):** An improved version of the old `mysql` extension.
*   **PDO (PHP Data Objects):** A more portable and flexible API that can connect to various database systems, not just MySQL.

PDO is generally recommended because it is database-agnostic.

## Connecting with MySQLi

There are two ways to use MySQLi:

*   **Procedural style:** Using functions.
*   **Object-oriented style:** Using methods on an object.

### MySQLi (Object-Oriented)

```php
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}
echo "Connected successfully";
```

### MySQLi (Procedural)

```php
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB";

// Create connection
$conn = mysqli_connect($servername, $username, $password, $dbname);

// Check connection
if (!$conn) {
  die("Connection failed: " . mysqli_connect_error());
}
echo "Connected successfully";
```

## Connecting with PDO

PDO uses a Data Source Name (DSN) to specify the database type, host, and database name.

```php
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "myDB";

try {
  $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
  // set the PDO error mode to exception
  $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  echo "Connected successfully";
} catch(PDOException $e) {
  echo "Connection failed: " . $e->getMessage();
}
```

## Closing the Connection

The connection will be closed automatically when the script ends. To close it before, you can use:

*   **MySQLi (Object-Oriented):** `$conn->close();`
*   **MySQLi (Procedural):** `mysqli_close($conn);`
*   **PDO:** `$conn = null;`