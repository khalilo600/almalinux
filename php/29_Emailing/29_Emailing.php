<?php

// ----------------------------------------------------------------
// 29_Emailing.php
// ----------------------------------------------------------------

echo "<h1>Emailing in PHP</h1>";

// --- 1. The built-in mail() function ---
echo "<h2>1. The built-in <code>mail()</code> function</h2>";
echo "<p>The <code>mail()</code> function is the simplest way to send an email in PHP, but it has significant limitations and often doesn't work on local development environments without proper server configuration.</p>";

echo "<pre><code>" . htmlspecialchars("
\$to = \"recipient@example.com\";
\$subject = \"Test Email\";
\$message = \"This is a test email from a PHP script.\";
\$headers = \"From: sender@example.com\";

if (mail(\"$to\", \"$subject\", \"$message\", \"$headers\")) {
    echo \"Email sent successfully!\";
} else {
    echo \"Email sending failed.\";
}
") . "</code></pre>";

// The following code is commented out because it will likely fail on most development setups.
/*
$to = "recipient@example.com";
$subject = "Test Email";
$message = "This is a test email from a PHP script.";
$headers = "From: sender@example.com";

if (mail($to, $subject, $message, $headers)) {
    echo "<p style='color:green;'>Test email sent successfully!</p>";
} else {
    echo "<p style='color:red;'>Test email sending failed. This is expected on most local development servers.</p>";
}
*/

echo "<p style='color:red;'>The actual <code>mail()</code> function call is commented out to prevent errors.</p>";


// --- 2. Using a Library (Recommended) ---
echo "<h2>2. Using a Library like PHPMailer (Recommended)</h2>";
echo "<p>For real-world applications, using a library like PHPMailer is the best practice. It bypasses the limitations of the <code>mail()</code> function by connecting directly to an SMTP server.</p>";
echo "<p>First, you would install it with Composer:</p>";
echo "<pre><code>composer require phpmailer/phpmailer</code></pre>";

echo "<p>Then, you would use code like this:</p>";
echo "<pre><code>" . htmlspecialchars("
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php';

\$mail = new PHPMailer(true);

try {
    //Server settings
    \$mail->isSMTP();
    \$mail->Host       = 'smtp.mailtrap.io'; // Example SMTP server (Mailtrap)
    \$mail->SMTPAuth   = true;
    \$mail->Username   = 'your_smtp_username';
    \$mail->Password   = 'your_smtp_password';
    \$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    \$mail->Port       = 587;

    //Recipients
    \$mail->setFrom('from@example.com', 'Your Name');
    \$mail->addAddress('recipient@example.com', 'Recipient Name');

    //Content
    \$mail->isHTML(true);
    \$mail->Subject = 'Email from PHPMailer';
    \$mail->Body    = 'This is an HTML message body <b>in bold!</b>';
    \$mail->AltBody = 'This is the body in plain text for non-HTML mail clients';

    \$mail->send();
    echo 'Message has been sent';
} catch (Exception \$e) {
    echo "Message could not be sent. Mailer Error: {\\$mail->ErrorInfo}";
}
") . "</code></pre>";

echo "<p><em>The PHPMailer code is not executed here as it requires installation via Composer and valid SMTP credentials.</em></p>";

?>