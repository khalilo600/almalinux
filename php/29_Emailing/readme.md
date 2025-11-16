# 29 Emailing

PHP provides the `mail()` function to send emails from within a script.

## The `mail()` Function

The syntax for the `mail()` function is:

```php
mail(to, subject, message, headers, parameters);
```

| Parameter   | Description                                                                                             |
| :---        | :---                                                                                                    |
| `to`        | Required. Specifies the receiver / receivers of the email.                                              |
| `subject`   | Required. Specifies the subject of the email.                                                           |
| `message`   | Required. Specifies the message to be sent.                                                             |
| `headers`   | Optional. Specifies additional headers, like From, Cc, and Bcc.                                         |
| `parameters`| Optional. Specifies an additional parameter to the sendmail program.                                    |

### Simple Example

```php
$to = "somebody@example.com";
$subject = "My subject";
$txt = "Hello world!";
$headers = "From: webmaster@example.com";

mail($to, $subject, $txt, $headers);
```

**Important:** For the `mail()` function to work, your server needs to have a properly configured mail server (like Sendmail or Postfix). On local development machines (like XAMPP or WAMP), this is often not configured by default, and the `mail()` function will not work without additional setup.

## Challenges with the `mail()` Function

The built-in `mail()` function has several limitations:

*   **Configuration:** It relies on the server's mail configuration, which can be complex to set up correctly.
*   **Authentication:** It doesn't provide an easy way to send email through an external SMTP server that requires authentication (like Gmail, SendGrid, or Mailgun).
*   **Email Formatting:** Creating complex, multi-part emails (e.g., with both HTML and plain text versions) or adding attachments is cumbersome.
*   **Reliability:** Emails sent with `mail()` are more likely to be flagged as spam by receiving mail servers.

## Using a Library (Recommended)

Because of these challenges, it is **highly recommended** to use a dedicated library for sending emails in a real-world application. These libraries make it much easier to send emails reliably and handle complex scenarios.

### PHPMailer

PHPMailer is one of the most popular email sending libraries for PHP.

**Key Features:**

*   Can send emails via SMTP, so it doesn't depend on the local mail server.
*   Supports authentication.
*   Supports HTML and plain text emails.
*   Supports attachments.
*   Excellent documentation and community support.

**Installation (with Composer):**

```bash
composer require phpmailer/phpmailer
```

**Example Usage:**

```php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

$mail = new PHPMailer(true);

try {
    //Server settings
    $mail->isSMTP();
    $mail->Host       = 'smtp.example.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'user@example.com';
    $mail->Password   = 'secret';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    //Recipients
    $mail->setFrom('from@example.com', 'Mailer');
    $mail->addAddress('joe@example.net', 'Joe User');

    //Content
    $mail->isHTML(true);
    $mail->Subject = 'Here is the subject';
    $mail->Body    = 'This is the HTML message body <b>in bold!</b>';
    $mail->AltBody = 'This is the body in plain text for non-HTML mail clients';

    $mail->send();
    echo 'Message has been sent';
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
```