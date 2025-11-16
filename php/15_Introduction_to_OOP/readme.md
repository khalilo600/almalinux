# 15 Introduction to OOP

Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects", which can contain data, in the form of fields (often known as attributes or properties), and code, in the form of procedures (often known as methods).

## Classes and Objects

*   **Class:** A blueprint for creating objects. A class defines the properties and methods that an object will have.
*   **Object:** An instance of a class.

### Defining a Class

A class is defined by using the `class` keyword, followed by the name of the class and a pair of curly braces (`{}`).

```php
class Fruit {
  // Properties
  public $name;
  public $color;

  // Methods
  function set_name($name) {
    $this->name = $name;
  }
  function get_name() {
    return $this->name;
  }
}
```

### Creating an Object

Once you have a class, you can create objects from it using the `new` keyword.

```php
$apple = new Fruit();
$banana = new Fruit();

$apple->set_name('Apple');
$banana->set_name('Banana');

echo $apple->get_name();
echo $banana->get_name();
```

## The `$this` Keyword

The `$this` keyword refers to the current object. It is only available inside methods.

## Access Modifiers

Access modifiers control where properties and methods can be accessed from.

*   `public`: The property or method can be accessed from anywhere. This is the default.
*   `protected`: The property or method can be accessed within the class and by classes derived from that class.
*   `private`: The property or method can ONLY be accessed within the class.

## Constructor

A constructor is a special method that is automatically called when an object is created. It is used to initialize the object's properties.

A constructor is defined with the `__construct()` method.

```php
class Car {
  public $name;

  function __construct($name) {
    $this->name = $name;
  }
}

$volvo = new Car("Volvo");
echo $volvo->name;
```

## Destructor

A destructor is a special method that is called when an object is destroyed. It is used to clean up resources.

A destructor is defined with the `__destruct()` method.

```php
class MyClass {
  function __construct() {
    echo "In constructor\n";
  }

  function __destruct() {
    echo "In destructor\n";
  }
}

$obj = new MyClass();
// The destructor will be called at the end of the script
```