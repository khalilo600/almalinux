<?php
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

$sql = "SELECT Users.name AS user, Products.name AS product
FROM Users
INNER JOIN Products ON Users.id = Products.user_id
ORDER BY Users.name;";

$result = $conn->query($sql);

if ($result->num_rows > 0) {
  while($row = $result->fetch_assoc()) {
    echo "User: " . $row["user"]. " - Product: " . $row["product"]. "<br>";
  }
} else {
  echo "0 results";
}
$conn->close();
?>