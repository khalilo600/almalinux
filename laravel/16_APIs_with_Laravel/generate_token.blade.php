<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generate API Token</title>
</head>
<body>
    <h1>Generate API Token</h1>
    <p>Logged in as: {{ Auth::user()->name }}</p>

    <form method="POST" action="/api/tokens/create">
        @csrf
        <label for="token_name">Token Name:</label>
        <input type="text" id="token_name" name="token_name" required>
        <button type="submit">Generate Token</button>
    </form>

    @if (session('token'))
        <p>Your new API Token: <code>{{ session('token') }}</code></p>
        <p><em>Store this token securely. You will not see it again.</em></p>
    @endif

    <p><a href="/">Back to Home</a></p>
</body>
</html>
