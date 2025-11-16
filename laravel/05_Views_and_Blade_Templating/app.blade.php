<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel App - @yield('title', 'Default Title')</title>
    <style>
        body { font-family: sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
        .header { background-color: #333; color: white; padding: 10px; text-align: center; }
        .nav { background-color: #555; padding: 10px; text-align: center; }
        .nav a { color: white; text-decoration: none; margin: 0 15px; }
        .container { max-width: 960px; margin: 20px auto; background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .sidebar { float: left; width: 20%; padding: 10px; background-color: #eee; min-height: 200px; }
        .content { margin-left: 25%; padding: 10px; }
        .footer { clear: both; text-align: center; padding: 10px; background-color: #333; color: white; position: fixed; bottom: 0; width: 100%; }
    </style>
</head>
<body>
    <div class="header">
        <h1>My Laravel Application</h1>
    </div>
    <div class="nav">
        <a href="{{ route('home') }}">Home</a>
        <a href="{{ route('about') }}">About</a>
        <a href="{{ route('greeting', ['name' => 'Guest']) }}">Greeting</a>
        <a href="{{ route('contact') }}">Contact</a>
    </div>

    <div class="container">
        <div class="sidebar">
            @section('sidebar')
                <h3>Main Sidebar</h3>
                <ul>
                    <li>Link 1</li>
                    <li>Link 2</li>
                </ul>
            @show
        </div>
        <div class="content">
            @yield('content')
        </div>
    </div>

    <div class="footer">
        @include('partials.footer_text')
    </div>
</body>
</html>
