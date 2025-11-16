<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
</head>
<body>
    <h1>Welcome to your Dashboard!</h1>
    <p>You are logged in as {{ Auth::user()->name }}.</p>
    <form method="POST" action="{{ route('logout') }}">
        @csrf
        <button type="submit">Logout</button>
    </form>
    <a href="/">Go to Home</a>
    @can('view-admin-dashboard')
        <p><a href="{{ route('admin.panel') }}">Go to Admin Panel</a></p>
    @endcan
</body>
</html>
