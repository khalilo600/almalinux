# 14 Cookies and Sessions

Cookies and Sessions are used to store information about the user on the server side for later use.

## Cookies

A cookie is a small file that the server embeds on the user's computer. Each time the same computer requests a page with a browser, it will send the cookie too.

### Creating a Cookie

A cookie is created with the `setcookie()` function.

```php
setcookie(name, value, expire, path, domain, secure, httponly);
```

Only the `name` parameter is required. All other parameters are optional.

```php
$cookie_name = "user";
$cookie_value = "John Doe";
$expiry_time = time() + (86400 * 30); // 86400 = 1 day
setcookie($cookie_name, $cookie_value, $expiry_time, "/");
```

### Accessing Cookie Values

Cookie values are stored in the `$_COOKIE` superglobal.

```php
if(!isset($_COOKIE[$cookie_name])) {
  echo "Cookie named '" . $cookie_name . "' is not set!";
} else {
  echo "Cookie '" . $cookie_name . "' is set!<br>";
  echo "Value is: " . $_COOKIE[$cookie_name];
}
```

### Deleting a Cookie

To delete a cookie, you should call `setcookie()` with an expiration date in the past.

```php
setcookie("user", "", time() - 3600);
```

## Sessions

A session is a way to store information (in variables) to be used across multiple pages. Unlike a cookie, the information is not stored on the users computer.

### Starting a Session

A session is started with the `session_start()` function. This function must be called before any HTML is sent to the browser.

```php
session_start();
```

### Storing and Accessing Session Data

Session data is stored in the `$_SESSION` superglobal.

```php
// Store session data
$_SESSION["favcolor"] = "green";
$_SESSION["favanimal"] = "cat";

// Access session data
echo "Favorite color is " . $_SESSION["favcolor"] . ".<br>";
```

### Destroying a Session

To remove all global session variables and destroy the session, use `session_unset()` and `session_destroy()`.

```php
// remove all session variables
session_unset();

// destroy the session
session_destroy();
```