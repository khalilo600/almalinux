<?php

// ----------------------------------------------------------------
// 18_Interfaces_and_Abstract_Classes.php
// ----------------------------------------------------------------

echo "<h1>Interfaces and Abstract Classes</h1>";

// 1. Interfaces
echo "<h2>1. Interfaces</h2>";

// An interface defines a contract for what methods a class must implement.
interface Animal {
    public function makeSound();
}

class Cat implements Animal {
    public function makeSound() {
        echo "Meow<br>";
    }
}

class Dog implements Animal {
    public function makeSound() {
        echo "Woof<br>";
    }
}

$cat = new Cat();
$dog = new Dog();

$animals = [$cat, $dog];

foreach ($animals as $animal) {
    $animal->makeSound();
}

// 2. Abstract Classes
echo "<h2>2. Abstract Classes</h2>";

// An abstract class is a class that cannot be instantiated on its own.
// It must be extended by a child class.
// It can contain both abstract methods (without a body) and concrete methods (with a body).
abstract class ParentClass {
    // Abstract method
    abstract protected function prefixName($name);

    // Concrete method
    public function printOut($name) {
        echo $this->prefixName($name) . "<br>";
    }
}

class ChildClass extends ParentClass {
    // The child class must implement the abstract method from the parent.
    public function prefixName($name) {
        if ($name == "John Doe") {
            $prefix = "Mr.";
        } elseif ($name == "Jane Doe") {
            $prefix = "Mrs.";
        } else {
            $prefix = "";
        }
        return "{$prefix} {$name}";
    }
}

$person = new ChildClass();
$person->printOut("John Doe");
$person->printOut("Jane Doe");


// 3. Key Differences Illustrated
echo "<h2>3. Key Differences</h2>";

// A class can implement multiple interfaces
interface A { public function doA(); }
interface B { public function doB(); }

class MyMulti implements A, B {
    public function doA() { echo "Doing A.<br>"; }
    public function doB() { echo "Doing B.<br>"; }
}

$multi = new MyMulti();
$multi->doA();
$multi->doB();

// A class can only extend one abstract class.

echo "See the readme.md file for a more detailed comparison.";

?>