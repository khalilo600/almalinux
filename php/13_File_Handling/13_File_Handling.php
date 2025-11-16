<?php

// ----------------------------------------------------------------
// 13_File_Handling.php
// ----------------------------------------------------------------

echo "<h1>File Handling</h1>";

// We will create a test file to work with
$test_file = "testfile.txt";

// 1. Writing to a file with file_put_contents()
echo "<h2>1. Writing to a file with file_put_contents()</h2>";
$content_to_write = "This is the first line.\nThis is the second line.\n";
file_put_contents($test_file, $content_to_write);
echo "Wrote content to $test_file.<br>";

// 2. Reading a file with file_get_contents()
echo "<h2>2. Reading a file with file_get_contents()</h2>";
if (file_exists($test_file)) {
    $file_content = file_get_contents($test_file);
    echo "Content of $test_file:<br>";
    echo nl2br($file_content); // nl2br converts newlines to <br> tags for HTML display
} else {
    echo "$test_file does not exist.<br>";
}

// 3. Appending to a file
echo "<h2>3. Appending to a file</h2>";
$content_to_append = "This is an appended line.\n";
file_put_contents($test_file, $content_to_append, FILE_APPEND);
echo "Appended content to $test_file.<br>";

// Reading the file again to show the appended content
$file_content_appended = file_get_contents($test_file);
echo "Content of $test_file after appending:<br>";
echo nl2br($file_content_appended);

// 4. Using fopen(), fread(), fwrite(), fclose()
echo "<h2>4. Using fopen(), fread(), fwrite(), fclose()</h2>";

// Writing with fopen/fwrite
$myfile_write = fopen("testfile2.txt", "w") or die("Unable to open file!");
$txt = "John Doe\n";
fwrite($myfile_write, $txt);
$txt = "Jane Doe\n";
fwrite($myfile_write, $txt);
fclose($myfile_write);
echo "Wrote to testfile2.txt using fopen/fwrite.<br>";

// Reading with fopen/fread
$myfile_read = fopen("testfile2.txt", "r") or die("Unable to open file!");
echo "Content of testfile2.txt using fopen/fread:<br>";
echo nl2br(fread($myfile_read, filesize("testfile2.txt")));
fclose($myfile_read);

// 5. Deleting a file
echo "<h2>5. Deleting a file</h2>";
if (file_exists($test_file)) {
    unlink($test_file);
    echo "Deleted $test_file.<br>";
}
if (file_exists("testfile2.txt")) {
    unlink("testfile2.txt");
    echo "Deleted testfile2.txt.<br>";
}

?>