<?php

// ----------------------------------------------------------------
// 22_Introduction_to_Composer.php
// ----------------------------------------------------------------

echo "<h1>Introduction to Composer</h1>";

echo "<p>Composer is a command-line tool for dependency management in PHP. Therefore, the examples are best run from the command line rather than in a browser.</p>";

echo "<p>This file serves as a conceptual guide. Please see the <code>readme.md</code> file for detailed instructions on how to use Composer.</p>";

echo "<h2>Example Workflow</h2>";

echo "<ol>";
echo "<li><strong>Install Composer:</strong> Follow the instructions on <a href=\"https://getcomposer.org/\" target=\"_blank\">getcomposer.org</a> to install Composer on your system.</li>";
echo "<li><strong>Create <code>composer.json</code>:</strong> In your project directory, create a file named <code>composer.json</code>.</li>";
echo "<li><strong>Define Dependencies:</strong> Add the packages your project needs to the `require` section of <code>composer.json</code>. For example, to use the logging library Monolog:</li>";
echo "<pre><code>{
    \"require\": {
        \"monolog/monolog\": \"2.0.*\"
    }
}</code></pre>";
echo "<li><strong>Install Packages:</strong> Run the command <code>composer install</code> in your terminal. This will download Monolog into a <code>vendor</code> directory.</li>";
echo "<li><strong>Autoload and Use:</strong> Include Composer's autoloader in your PHP script and start using the library.</li>";
echo "</ol>";

echo "<h2>Example PHP Code (after running `composer install`)</h2>";

echo "<pre><code>";
echo htmlspecialchars("
// 1. Include the autoloader
require 'vendor/autoload.php';

// 2. Import the necessary classes
use Monolog\Logger;
use Monolog\Handler\StreamHandler;

// 3. Use the library
// Create a log channel
$log = new Logger('MyLogger');
$log->pushHandler(new StreamHandler('my-app.log', Logger::WARNING));

// Add records to the log
$log->warning('This is a warning message.');
$log->error('This is an error message.');

");
echo "</code></pre>";

// The following code will cause a fatal error if you haven't run `composer install`
/*

require 'vendor/autoload.php';

use Monolog\Logger;
use Monolog\Handler\StreamHandler;

// create a log channel
$log = new Logger('MyLogger');
$log->pushHandler(new StreamHandler('my-app.log', Logger::WARNING));

// add records to the log
$log->warning('This is a warning message.');
$log->error('This is an error message.');

echo "<p><em>Log messages have been written to <code>my-app.log</code>.</em></p>";

*/

echo "<p><em>The actual PHP code to use Monolog is commented out in this file to prevent errors if Composer has not been run.</em></p>";

?>