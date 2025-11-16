# 18 Interfaces and Abstract Classes

Interfaces and abstract classes are two important concepts in object-oriented programming that allow you to define a common structure for a group of related classes.

## Interfaces

Interfaces allow you to specify what methods a class should implement.

Interfaces are declared with the `interface` keyword.

```php
interface Animal {
  public function makeSound();
}

class Cat implements Animal {
  public function makeSound() {
    echo "Meow";
  }
}
```

A class can implement multiple interfaces.

```php
interface A {}
interface B {}

class C implements A, B {}
```

## Abstract Classes

An abstract class is a class that contains at least one abstract method. An abstract method is a method that is declared, but not implemented in the code.

An abstract class or method is defined with the `abstract` keyword.

When inheriting from an abstract class, the child class method must be defined with the same name, and the same or a less restricted access modifier.

```php
abstract class ParentClass {
  // Abstract method with an argument
  abstract protected function prefixName($name);
}

class ChildClass extends ParentClass {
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
```

## Differences between Interfaces and Abstract Classes

*   Interfaces cannot have properties, while abstract classes can.
*   All interface methods must be public, while abstract class methods can be public or protected.
*   All methods in an interface are abstract, so they cannot be implemented in code. Abstract classes can have both abstract and concrete methods.
*   A class can implement multiple interfaces, but it can only inherit from one abstract class.