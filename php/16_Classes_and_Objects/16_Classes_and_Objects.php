<?php

// ----------------------------------------------------------------
// 16_Classes_and_Objects_Advanced.php
// ----------------------------------------------------------------

echo "<h1>Classes and Objects (Advanced)</h1>";

// 1. Class Constants
echo "<h2>1. Class Constants</h2>";

class Goodbye {
    const LEAVING_MESSAGE = "Thank you for visiting!";
}

echo Goodbye::LEAVING_MESSAGE . "<br>";


// 2. Static Methods
echo "<h2>2. Static Methods</h2>";

class Greeting {
    public static function welcome() {
        echo "Hello World!<br>";
    }
}

// Call static method directly without creating an instance
Greeting::welcome();


// 3. Static Properties
echo "<h2>3. Static Properties</h2>";

class Pi {
    public static $value = 3.14159;
}

// Access static property directly
echo "The value of Pi is " . Pi::$value . "<br>";


// 4. Using `self` for static members
echo "<h2>4. Using `self` for static members</h2>";

class MathUtils {
    public static $pi = 3.14159;

    public static function circleArea($radius) {
        // Use `self::` to access a static property within the class
        return self::$pi * $radius * $radius;
    }
}

echo "Area of a circle with radius 5: " . MathUtils::circleArea(5) . "<br>";


// 5. Static properties and methods in context
echo "<h2>5. Static properties and methods in context</h2>";

class Counter {
    // A static property to track the number of objects created
    public static $objectCount = 0;

    public function __construct() {
        // Increment the static counter each time a new object is created
        self::$objectCount++;
    }
}

$c1 = new Counter();
$c2 = new Counter();
$c3 = new Counter();

echo "Number of Counter objects created: " . Counter::$objectCount . "<br>";

?>