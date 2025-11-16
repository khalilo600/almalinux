<?php

// ----------------------------------------------------------------
// 11_Superglobals.php
// ----------------------------------------------------------------

echo "<h1>Superglobals</h1>";

// 1. $GLOBALS
echo "<h2>1. \$GLOBALS</h2>";
$x = 10;
$y = 20;

function add() {
    $GLOBALS['z'] = $GLOBALS['x'] + $GLOBALS['y'];
}

add();
echo "z = $z <br>";

// 2. $_SERVER
echo "<h2>2. \$_SERVER</h2>";
echo '$_SERVER["PHP_SELF"]: ' . $_SERVER['PHP_SELF'] . "<br>";
echo '$_SERVER["SERVER_NAME"]: ' . $_SERVER['SERVER_NAME'] . "<br>";
echo '$_SERVER["REQUEST_METHOD"]: ' . $_SERVER['REQUEST_METHOD'] . "<br>";
echo '$_SERVER["QUERY_STRING"]: ' . $_SERVER['QUERY_STRING'] . "<br>";

// 3. $_GET
// Try accessing this page with a query string, e.g., ?name=John&age=30
echo "<h2>3. \$_GET</h2>";
if (isset($_GET['name'])) {
    echo "Hello, " . htmlspecialchars($_GET['name']) . "!<br>";
}
if (isset($_GET['age'])) {
    echo "You are " . htmlspecialchars($_GET['age']) . " years old.<br>";
}

// 4. $_POST
// This is usually used with a form.
echo "<h2>4. \$_POST</h2>";
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['username'])) {
    echo "Hello, " . htmlspecialchars($_POST['username']) . " from the form!<br>";
}

// 5. $_REQUEST
echo "<h2>5. \$_REQUEST</h2>";
if (isset($_REQUEST['name'])) {
    echo "Hello again, " . htmlspecialchars($_REQUEST['name']) . "! (from \$_REQUEST)<br>";
}

?>

<h2>HTML Form for POST demo</h2>
<form method="post" action="<?php echo htmlspecialchars($_SERVER['PHP_SELF']); ?>">
  Name: <input type="text" name="username">
  <input type="submit">
</form>

<p><em>To test $_GET, add ?name=YourName&age=YourAge to the URL.</em></p>