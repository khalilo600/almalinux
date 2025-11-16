<?php

// ----------------------------------------------------------------
// 01_Introduction_to_PHP.php
// ----------------------------------------------------------------

/*
 * This script demonstrates some of the basic features of PHP.
 */

// 1. Basic Output:
// The `echo` statement is used to output text.
echo "Hello, this is PHP!";
echo "<br>"; // HTML line break

// You can also use `print`, which is very similar to `echo`.
print "This was printed using the 'print' statement.";
echo "<br>";

// 2. Embedding PHP in HTML:
// You can switch between PHP and HTML modes.
?>

<!DOCTYPE html>
<html>
<head>
    <title>PHP Introduction</title>
</head>
<body>

    <h1>My First PHP Page</h1>

    <p>
        <?php
            // 3. Variables:
            // Variables in PHP start with a `$` sign.
            $greeting = "Hello from inside the HTML!";
            echo $greeting;
        ?>
    </p>

    <p>
        <?php
            // 4. Simple Logic:
            // You can use control structures like `if` statements.
            $time = date("H"); // Get the current hour

            if ($time < "12") {
                echo "Good morning!";
            } elseif ($time < "18") {
                echo "Good afternoon!";
            } else {
                echo "Good evening!";
            }
        ?>
    </p>

</body>
</html>

<?php
// Back to pure PHP mode.

// 5. Comments:
// This is a single-line comment.
# This is also a single-line comment.

/*
  This is a
  multi-line
  comment block.
*/

echo "<br>End of the script.";

?>