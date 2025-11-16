<?php

// ----------------------------------------------------------------
// 27_Introduction_to_Frameworks.php
// ----------------------------------------------------------------

echo "<h1>Introduction to PHP Frameworks</h1>";

echo "<p>A PHP framework provides a basic structure for streamlining the development of web applications. Since frameworks are complex, full-stack applications themselves, this file serves as a conceptual guide rather than a runnable code example.</p>";

echo "<p>Please see the <code>readme.md</code> file for a detailed introduction to what frameworks are, why you should use them, and a list of popular options.</p>";


echo "<h2>Why Use a Framework?</h2>";
echo "<ul>";
echo "<li><strong>Speed:</strong> Pre-built components for tasks like database access and validation save a lot of time.</li>";
echo "<li><strong>Organization:</strong> They often enforce the Model-View-Controller (MVC) pattern, which keeps your code clean and maintainable.</li>";
echo "<li><strong>Security:</strong> Frameworks include built-in defenses against common attacks like SQL Injection and XSS.</li>";
echo "<li><strong>Best Practices:</strong> They guide you towards writing better, more professional code.</li>";
echo "</ul>";


echo "<h2>The MVC Pattern Explained</h2>";
echo "<dl>";
echo "<dt><strong>Model</strong></dt>";
echo "<dd>The data and business logic. Interacts with your database.</dd>";
echo "<dt><strong>View</strong></dt>";
echo "<dd>The presentation layer. What the user sees (HTML, CSS).</dd>";
echo "<dt><strong>Controller</strong></dt>";
echo "<dd>Handles user requests, gets data from the Model, and passes it to the View.</dd>";
echo "</dl>";


echo "<h2>Popular Frameworks</h2>";
echo "<ul>";
echo "<li><strong>Laravel:</strong> Known for its elegant syntax and rich feature set. Great for all kinds of projects.</li>";
echo "<li><strong>Symfony:</strong> Highly flexible and component-based. Excellent for large, complex enterprise applications.</li>";
echo "<li><strong>CodeIgniter:</strong> Lightweight and fast with a small footprint. Easy to learn.</li>";
echo "</ul>";


echo "<h2>Getting Started (Example with Laravel)</h2>";
echo "<p>Most frameworks are installed using Composer. To start a new Laravel project, you would run the following command in your terminal:</p>";
echo "<pre><code>composer create-project laravel/laravel my-awesome-project</code></pre>";
echo "<p>This command creates a new directory called <code>my-awesome-project</code>, downloads Laravel, and installs all its dependencies. You would then run a local development server to see your new application.</p>";

?>