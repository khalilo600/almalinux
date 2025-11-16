# 24 Date and Time

PHP has a set of functions to work with dates and times.

## The `date()` Function

The `date()` function formats a local date and time, and returns the formatted date string.

```php
date(format, timestamp)
```

The `format` parameter is required and specifies how to format the date/time. The `timestamp` parameter is optional and specifies a Unix timestamp. If omitted, the current local time is used.

### Common Date Format Characters

*   `Y`: A full numeric representation of a year, 4 digits (e.g., `2023`)
*   `y`: A two digit representation of a year (e.g., `23`)
*   `m`: Numeric representation of a month, with leading zeros (01 to 12)
*   `n`: Numeric representation of a month, without leading zeros (1 to 12)
*   `M`: A short textual representation of a month, three letters (e.g., `Jan`)
*   `F`: A full textual representation of a month (e.g., `January`)
*   `d`: Day of the month, 2 digits with leading zeros (01 to 31)
*   `j`: Day of the month without leading zeros (1 to 31)
*   `D`: A textual representation of a day, three letters (e.g., `Mon`)
*   `l`: A full textual representation of the day of the week (e.g., `Monday`)
*   `H`: 24-hour format of an hour with leading zeros (00 to 23)
*   `h`: 12-hour format of an hour with leading zeros (01 to 12)
*   `i`: Minutes with leading zeros (00 to 59)
*   `s`: Seconds with leading zeros (00 to 59)
*   `a`: Lowercase Ante meridiem and Post meridiem (`am` or `pm`)
*   `A`: Uppercase Ante meridiem and Post meridiem (`AM` or `PM`)

Example:

```php
echo "Today is " . date("Y-m-d") . "<br>";
echo "The time is " . date("h:i:sa");
```

## The `time()` Function

The `time()` function returns the current time as a Unix timestamp (the number of seconds since the Unix Epoch, January 1 1970 00:00:00 GMT).

## The `strtotime()` Function

The `strtotime()` function is used to convert a human readable date string into a Unix timestamp.

```php
$d=strtotime("10:30pm April 15 2014");
echo "Created date is " . date("Y-m-d h:i:sa", $d);
```

## The `DateTime` Object

PHP also provides an object-oriented way to work with dates and times using the `DateTime` class. This is often preferred for more complex date and time manipulations.

```php
$date = new DateTime();
echo $date->format('Y-m-d H:i:s');

$date->modify('+1 day');
echo $date->format('Y-m-d H:i:s');
```