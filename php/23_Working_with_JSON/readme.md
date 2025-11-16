# 23 Working with JSON

JSON (JavaScript Object Notation) is a lightweight data-interchange format. It is easy for humans to read and write and easy for machines to parse and generate.

PHP has built-in functions to work with JSON.

## Encoding: `json_encode()`

The `json_encode()` function is used to encode a PHP value into a JSON formatted string.

This function works with associative arrays and objects.

### Encoding an Associative Array

```php
$age = array("Peter"=>35, "Ben"=>37, "Joe"=>43);

echo json_encode($age);
// Output: {"Peter":35,"Ben":37,"Joe":43}
```

### Encoding an Object

```php
class Person {
  public $name;
  public $age;
}

$p1 = new Person();
$p1->name = "John";
$p1->age = 30;

echo json_encode($p1);
// Output: {"name":"John","age":30}
```

## Decoding: `json_decode()`

The `json_decode()` function is used to decode a JSON string.

By default, `json_decode()` returns an object.

```php
$jsonobj = '{"Peter":35,"Ben":37,"Joe":43}';

$obj = json_decode($jsonobj);

echo $obj->Peter; // 35
```

You can also pass a second boolean parameter to `json_decode()` to get an associative array instead of an object.

```php
$jsonobj = '{"Peter":35,"Ben":37,"Joe":43}';

$arr = json_decode($jsonobj, true);

echo $arr["Peter"]; // 35
```

## Looping Through the Values

Once you have decoded the JSON into a PHP object or array, you can loop through the values like any other object or array.

### Looping through an object:

```php
$obj = json_decode($jsonobj);

foreach($obj as $key => $value) {
  echo $key . " => " . $value . "<br>";
}
```

### Looping through an associative array:

```php
$arr = json_decode($jsonobj, true);

foreach($arr as $key => $value) {
  echo $key . " => " . $value . "<br>";
}
```