<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home</title>
</head>
<body>
    <h1>Welcome to the Home Page!</h1>
    @if (session('error'))
        <div style="color: red;">
            {{ session('error') }}
        </div>
    @endif
    <p>Try to access the <a href="/adults-only">Adults Only Page</a> (requires `age >= 18`).</p>
    <p>You can pass an age parameter in the URL, e.g., <a href="/adults-only?age=20">/adults-only?age=20</a></p>
    <p>Or try <a href="/adults-only?age=10">/adults-only?age=10</a> to be redirected.</p>
</body>
</html>
