<?php

// ----------------------------------------------------------------
// 15_Introduction_to_OOP.php
// ----------------------------------------------------------------

echo "<h1>Introduction to OOP</h1>";

// 1. Defining a Class
echo "<h2>1. Defining a Class and Creating Objects</h2>";

class Fruit {
    // Properties (variables)
    public $name;
    public $color;

    // Methods (functions)
    function set_name($name) {
        $this->name = $name;
    }

    function get_name() {
        return $this->name;
    }
    
    function set_color($color) {
        $this->color = $color;
    }

    function get_color() {
        return $this->color;
    }
}

// Creating objects (instances) of the Fruit class
$apple = new Fruit();
$apple->set_name('Apple');
$apple->set_color('Red');

echo "Name: " . $apple->get_name() . "<br>";
echo "Color: " . $apple->get_color() . "<br>";

$banana = new Fruit();
$banana->set_name('Banana');
$banana->set_color('Yellow');

echo "<br>Name: " . $banana->get_name() . "<br>";
echo "Color: " . $banana->get_color() . "<br>";


// 2. Constructor
echo "<h2>2. Constructor</h2>";

class Car {
    public $name;
    public $year;

    // The constructor method is called automatically when a new object is created.
    function __construct($name, $year) {
        $this->name = $name;
        $this->year = $year;
        echo "A new car '{$this->name}' from {$this->year} has been created.<br>";
    }

    function get_details() {
        return "This car is a {$this->name} from {$this->year}.";
    }
}

$volvo = new Car("Volvo", 2022);
echo $volvo->get_details() . "<br>";

$toyota = new Car("Toyota", 2023);
echo $toyota->get_details() . "<br>";


// 3. Destructor
echo "<h2>3. Destructor</h2>";

class MyClass {
    function __construct() {
        echo "In constructor.<br>";
    }

    // The destructor is called when the object is destroyed (e.g., at the end of the script).
    function __destruct() {
        echo "In destructor. The object is being destroyed.<br>";
    }
}

$obj = new MyClass();
echo "This is the main part of the script.<br>";
// The destructor for $obj will be called automatically at the end of the script execution.

?>