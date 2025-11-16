<?php
// ----------------------------------------------------------------
// 14_Cookies_and_Sessions.php
// ----------------------------------------------------------------

// --- SESSIONS ---
// Session handling must be started before any HTML is output.
session_start();

// --- COOKIES ---
// Cookie handling must also be done before any HTML is output.
$cookie_name = "my_test_cookie";
$cookie_value = "This is a test cookie value";
// Set a cookie that expires in 1 hour
setcookie($cookie_name, $cookie_value, time() + 3600, "/");

?>
<!DOCTYPE html>
<html>
<head>
    <title>Cookies and Sessions</title>
</head>
<body>

    <h1>Cookies and Sessions</h1>

    <h2>Cookies</h2>
    <?php
    if (!isset($_COOKIE[$cookie_name])) {
        echo "Cookie named '{$cookie_name}' is not set! (You might need to refresh the page once).<br>";
    } else {
        echo "Cookie '{$cookie_name}' is set!<br>";
        echo "Value is: '" . htmlspecialchars($_COOKIE[$cookie_name]) . "'<br>";
    }
    ?>
    <p><a href="?action=delete_cookie">Click here to delete the cookie.</a></p>
    <?php
    if (isset($_GET['action']) && $_GET['action'] == 'delete_cookie') {
        // To delete a cookie, set its expiration date to the past
        setcookie($cookie_name, "", time() - 3600, "/");
        echo "<p>Cookie deleted. Please refresh the page to see the effect.</p>";
    }
    ?>

    <hr>

    <h2>Sessions</h2>
    <?php
    // Check if session variables are set
    if (isset($_SESSION['page_views'])) {
        $_SESSION['page_views']++;
    } else {
        $_SESSION['page_views'] = 1;
    }

    if (isset($_SESSION['fav_color'])) {
        echo "Your favorite color is " . $_SESSION['fav_color'] . ".<br>";
    } else {
        echo "Favorite color is not set in the session.<br>";
    }

    echo "Page views in this session: " . $_SESSION['page_views'] . "<br>";
    ?>
    <p>
        <a href="?action=set_session">Set favorite color to 'blue'</a><br>
        <a href="?action=destroy_session">Destroy the session</a>
    </p>

    <?php
    if (isset($_GET['action'])) {
        if ($_GET['action'] == 'set_session') {
            $_SESSION['fav_color'] = 'blue';
            echo "<p>Session 'fav_color' is set to blue. Refresh to see the change.</p>";
        } elseif ($_GET['action'] == 'destroy_session') {
            // Unset all of the session variables.
            $_SESSION = array();

            // If it's desired to kill the session, also delete the session cookie.
            if (ini_get("session.use_cookies")) {
                $params = session_get_cookie_params();
                setcookie(session_name(), '', time() - 42000,
                    $params["path"], $params["domain"],
                    $params["secure"], $params["httponly"]
                );
            }

            // Finally, destroy the session.
            session_destroy();
            echo "<p>Session destroyed. Refresh the page.</p>";
        }
    }
    ?>

</body>
</html>