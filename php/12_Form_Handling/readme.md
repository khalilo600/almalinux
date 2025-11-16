# 12 Form Handling

One of the most important features of PHP is its ability to handle HTML forms. The superglobal variables `$_GET` and `$_POST` are used to collect form-data.

## The Form

A simple HTML form might look like this:

```html
<form action="welcome.php" method="post">
Name: <input type="text" name="name"><br>
E-mail: <input type="text" name="email"><br>
<input type="submit">
</form>
```

*   `action`: Specifies where to send the form-data when the form is submitted.
*   `method`: Specifies the HTTP method to use (`GET` or `POST`).

## GET vs. POST

### GET

*   Data is sent as URL parameters.
*   The length of the URL is limited (about 2000 characters).
*   Never use GET to send sensitive data (passwords, etc.).
*   Useful for search forms, where the user might want to bookmark the result.

### POST

*   Data is sent in the HTTP request body.
*   No limits on the amount of data to be sent.
*   More secure than GET because the data is not visible in the URL.

## Accessing Form Data

If the form above is submitted with the `POST` method, the `welcome.php` script can access the data like this:

```php
Welcome <?php echo $_POST["name"]; ?><br>
Your email address is: <?php echo $_POST["email"]; ?>
```

## Form Validation

It is very important to validate form data on the server-side to protect your script from malicious code.

When validating form data, you should typically check for:

*   **Presence:** Is the field empty?
*   **Format:** Is the data in the correct format (e.g., is the email address valid?)?
*   **Type:** Is the data of the expected type (e.g., is the age a number?)?

## Security: `htmlspecialchars()`

The `htmlspecialchars()` function converts special characters to HTML entities. This is important to prevent Cross-Site Scripting (XSS) attacks, where an attacker could inject malicious scripts into your page.

```php
$name = htmlspecialchars($_POST['name']);
```