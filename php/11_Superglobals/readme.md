# 11 Superglobals

Superglobals are built-in variables that are always available in all scopes. You can access them from any function, class, or file without having to do anything special.

## The PHP Superglobal Variables are:

*   `$GLOBALS`
*   `$_SERVER`
*   `$_REQUEST`
*   `$_POST`
*   `$_GET`
*   `$_FILES`
*   `$_ENV`
*   `$_COOKIE`
*   `$_SESSION`

### `$GLOBALS`

`$GLOBALS` is an associative array that contains references to all variables which are currently defined in the global scope of the script. The variable names are the keys of the array.

```php
$x = 75;
$y = 25;

function addition() {
  $GLOBALS['z'] = $GLOBALS['x'] + $GLOBALS['y'];
}

addition();
echo $z;
```

### `$_SERVER`

`$_SERVER` is an associative array containing information such as headers, paths, and script locations. The entries in this array are created by the web server.

Some common keys are:

*   `$_SERVER['PHP_SELF']`: Returns the filename of the currently executing script.
*   `$_SERVER['SERVER_NAME']`: Returns the name of the host server.
*   `$_SERVER['HTTP_HOST']`: Returns the Host header from the current request.
*   `$_SERVER['HTTP_USER_AGENT']`: Returns the User-Agent header from the current request.
*   `$_SERVER['SCRIPT_NAME']`: Returns the path of the current script.
*   `$_SERVER['REQUEST_METHOD']`: Returns the request method used to access the page (e.g., GET, POST).

### `$_REQUEST`, `$_POST`, `$_GET`

These superglobals are used to collect data after submitting an HTML form.

*   `$_GET`: An associative array of variables passed to the current script via the URL parameters (query string).
*   `$_POST`: An associative array of variables passed to the current script via the HTTP POST method.
*   `$_REQUEST`: An associative array that by default contains the contents of `$_GET`, `$_POST`, and `$_COOKIE`.