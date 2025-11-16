<?php

// ----------------------------------------------------------------
// 30_Advanced_OOP_Concepts.php
// ----------------------------------------------------------------

echo "<h1>Advanced OOP Concepts</h1>";

// --- 1. Traits ---
echo "<h2>1. Traits</h2>";
echo "<p>Traits allow for code reuse in single inheritance languages. A class can use multiple traits.</p>";

trait Loggable {
    public function log(
$message) {
        echo "[LOG]: " . $message . "<br>";
    }
}

trait Sharable {
    public function share(
$item) {
        echo "Sharing item: " . $item . "<br>";
    }
}

class BlogPost {
    use Loggable, Sharable;

    public function publish() {
        $this->log("Blog post published");
        $this->share("New Blog Post");
    }
}

$post = new BlogPost();
$post->publish();


// --- 2. Namespaces ---
echo "<h2>2. Namespaces</h2>";
echo "<p>Namespaces help avoid naming collisions. The following example is conceptual and would typically be split into multiple files.</p>";

echo "<pre><code>" . htmlspecialchars("
// File: App/Database/Connection.php
namespace App\Database;

class Connection {
    public function __construct() {
        echo 'Database connection created.<br>';
    }
}

// File: App/Email/Mailer.php
namespace App\Email;

class Mailer {
    public function __construct() {
        echo 'Mailer object created.<br>';
    }
}

// File: index.php
require 'App/Database/Connection.php';
require 'App/Email/Mailer.php';

// Using the `use` keyword
use App\Database\Connection;
use App\Email\Mailer;

$dbConnection = new Connection();
$mailer = new Mailer();
") . "</code></pre>";


// --- 3. Method Chaining ---
echo "<h2>3. Method Chaining</h2>";
echo "<p>Method chaining allows you to call multiple methods on the same object in a single line.</p>";

class TextFormatter {
    private $text;

    public function __construct(
$text) {
        $this->text = $text;
    }

    public function toUppercase() {
        $this->text = strtoupper($this->text);
        return $this; // Return the object to allow chaining
    }

    public function addExclamation() {
        $this->text .= '!';
        return $this;
    }

    public function getText() {
        return $this->text;
    }
}

$formatter = new TextFormatter("hello world");

// Chain the methods together
$formatted_text = $formatter->toUppercase()->addExclamation()->getText();

echo "Original: hello world<br>";
echo "Formatted: " . htmlspecialchars($formatted_text) . "<br>";

?>