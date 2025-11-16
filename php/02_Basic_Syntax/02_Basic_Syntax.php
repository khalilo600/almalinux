<?php

// ----------------------------------------------------------------
// 02_Basic_Syntax.php
// ----------------------------------------------------------------

// 1. PHP Tags
// The PHP code is enclosed within these tags. Everything outside is ignored by the PHP parser.

?>
<p>This is an HTML paragraph.</p>
<?php

// 2. Instruction Separation
// Each PHP statement must end with a semicolon.
echo "This is the first statement.";
echo "This is the second statement.";

// The closing tag ?> implies a semicolon, so the last statement doesn't strictly need one.
echo "This is the last statement before the closing tag"

?>
<?php // It's possible to have multiple PHP blocks in one file.

// 3. Comments
// There are a few ways to add comments in PHP.

// This is a single-line comment.
# This is also a single-line comment (less common).

/*
  This is a multi-line
  comment block. It can span
  multiple lines.
*/

// 4. Case Sensitivity

// Variable names are case-sensitive.
$message = "Hello, World!";
echo $message; // This will work.
// echo $Message; // This would generate a notice (undefined variable).

echo "<br>";

// Function names, however, are NOT case-sensitive.
function displayMessage() {
    echo "This is a message from a function.";
}

displaymessage(); // Calling with a different case still works.
echo "<br>";

// The same applies to built-in constructs and keywords (if, else, echo, etc.).
ECHO "This was printed using uppercase ECHO.<br>";
IF (true) {
    ECHO "This is inside an uppercase IF.<br>";
}

?>