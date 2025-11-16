# 16 Classes and Objects (Advanced)

This section covers some more advanced features of classes and objects in PHP.

## Constants

Class constants can be useful if you need to define some constant data within a class. A class constant is declared inside a class with the `const` keyword.

Class constants are case-sensitive. However, it is recommended to name the constants in all uppercase letters.

We can access a constant from outside the class by using the class name followed by the scope resolution operator (`::`) followed by the constant name.

```php
class Goodbye {
  const LEAVING_MESSAGE = "Thank you for visiting!";
}

echo Goodbye::LEAVING_MESSAGE;
```

## Static Methods

Static methods can be called directly - without creating an instance of the class first.

Static methods are declared with the `static` keyword.

```php
class Greeting {
  public static function welcome() {
    echo "Hello World!";
  }
}

// Call static method
Greeting::welcome();
```

## Static Properties

Static properties can be called directly - without creating an instance of a class.

Static properties are declared with the `static` keyword.

```php
class Pi {
  public static $value = 3.14159;
}

// Get static property
echo Pi::$value;
```

## `self` vs `$this`

*   `$this` refers to the current object instance.
*   `self` refers to the current class, and is used to access static properties and methods.