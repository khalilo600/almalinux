<?php

// ----------------------------------------------------------------
// 17_Inheritance.php
// ----------------------------------------------------------------

echo "<h1>Inheritance</h1>";

// 1. Basic Inheritance
echo "<h2>1. Basic Inheritance</h2>";

// Parent class
class Fruit {
    public $name;
    public $color;

    public function __construct($name, $color) {
        $this->name = $name;
        $this->color = $color;
    }

    public function intro() {
        echo "The fruit is {$this->name} and the color is {$this->color}.<br>";
    }
}

// Child class inheriting from Fruit
class Strawberry extends Fruit {
    public function message() {
        echo "Am I a fruit or a berry? <br>";
    }
}

$strawberry = new Strawberry("Strawberry", "red");
$strawberry->message(); // Method from child class
$strawberry->intro();   // Method from parent class


// 2. Overriding Inherited Methods and using `parent::`
echo "<h2>2. Overriding Inherited Methods</h2>";

class Apple extends Fruit {
    public $weight;

    public function __construct($name, $color, $weight) {
        // Call the parent constructor to set name and color
        parent::__construct($name, $color);
        $this->weight = $weight;
    }

    // Override the parent's intro method
    public function intro() {
        echo "The fruit is {$this->name}, the color is {$this->color}, and the weight is {$this->weight} grams.<br>";
    }
}

$apple = new Apple("Apple", "green", 150);
$apple->intro();


// 3. The `final` Keyword
echo "<h2>3. The `final` Keyword</h2>";

// If you uncomment the `final` keyword before a class, it cannot be extended.
/*
final class Vehicle {
    // ...
}
class Car extends Vehicle { // This would cause a fatal error
    // ...
}
*/

class Vehicle {
    // If you uncomment `final` here, the method cannot be overridden in child classes.
    /*
    final public function start() {
        echo "Vehicle started.<br>";
    }
    */
    public function start() {
        echo "Vehicle started.<br>";
    }
}

class Car extends Vehicle {
    // This would cause a fatal error if start() in Vehicle was final.
    public function start() {
        echo "Car started.<br>";
    }
}

$car = new Car();
$car->start();

echo "The `final` keyword is commented out in the code to prevent fatal errors.";

?>