# 30 Advanced OOP Concepts

This section covers some more advanced Object-Oriented Programming concepts in PHP that build upon the basics of classes, objects, and inheritance.

## Traits

PHP only supports single inheritance, meaning a child class can only inherit from one single parent. Traits are a mechanism for code reuse in single inheritance languages like PHP. A Trait is intended to group functionality in a fine-grained and consistent way.

Traits are declared with the `trait` keyword.

```php
trait message1 {
  public function msg1() {
    echo "OOP is fun! ";
  }
}

class Welcome {
  use message1;
}

$obj = new Welcome();
$obj->msg1();
```

A class can `use` multiple traits.

## Static Methods and Properties

Static methods and properties belong to the class itself, rather than to a specific object instance. They are accessed using the scope resolution operator `::`.

*   **Static Method:** A method that can be called without creating an object of the class.
*   **Static Property:** A property that is shared among all instances of a class.

```php
class Greeting {
  public static function welcome() {
    echo "Hello World!";
  }
}

Greeting::welcome();
```

## Namespaces

Namespaces are a way of encapsulating items. They can be seen as an abstract container for a group of classes, interfaces, functions, and constants.

This is useful for avoiding naming collisions between your code and internal PHP classes/functions/constants, or third-party libraries.

Namespaces are declared with the `namespace` keyword at the top of a file.

```php
// File: Html/Table.php
namespace Html;

class Table {
  public $title = "";
  public $numRows = 0;
  // ...
}
```

To use a class from a namespace, you can either refer to it by its fully qualified name, or use the `use` keyword.

```php
// Using the fully qualified name
$table = new \Html\Table();

// Or using the `use` keyword
use Html\Table;

$table = new Table();
```

## Method Chaining

Method chaining is a practice where multiple methods are called on the same object in a single statement. This is achieved by having each method in the chain return the current object (`$this`).

```php
class QueryBuilder {
    protected $query;

    public function select($fields) {
        $this->query = "SELECT " . $fields;
        return $this; // Return the object for chaining
    }

    public function from($table) {
        $this->query .= " FROM " . $table;
        return $this;
    }

    public function where($condition) {
        $this->query .= " WHERE " . $condition;
        return $this;
    }
}

$qb = new QueryBuilder();
$query = $qb->select("*")->from("users")->where("id = 1");
```