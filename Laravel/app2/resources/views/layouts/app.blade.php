<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title>@yield('title', 'My Laravel App')</title> <!-- Use our custom title yield -->

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Custom CSS for our alerts and general styling -->
        <style>
            body { font-family: sans-serif; margin: 20px; }
            nav a { margin-right: 15px; } /* This will be overridden by Breeze's navigation styling, but good to keep for our custom nav */
            .container { margin-top: 20px; }
            .alert { padding: 10px; margin-bottom: 15px; border-radius: 5px; }
            .alert-success { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
            .alert-danger { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
            .error { color: red; } /* This might be overridden by Breeze's validation error styling */
            ul { list-style-type: none; padding: 0; }
            li { margin-bottom: 10px; border: 1px solid #eee; padding: 10px; }
        </style>

        <!-- Scripts -->
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body class="font-sans antialiased">
        <div class="min-h-screen bg-gray-100">
            @include('layouts.navigation') {{-- Re-enabled --}}

            <!-- Page Heading -->
            @isset($header)
                <header class="bg-white shadow">
                    <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                        {{ $header }}
                    </div>
                </header>
            @endisset

            <!-- Page Content -->
            <main>
                <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    @if (session('success'))
                        <x-alert type="success" :message="session('success')" />
                    @endif

                    @if ($errors->any())
                        <x-alert type="danger">
                            <ul>
                                @foreach ($errors->all() as $error)
                                    <li>{{ $error }}</li>
                                @endforeach
                            </ul>
                        </x-alert>
                    @endif

                    @yield('content') <!-- This is where the main content of each page will be injected -->
                </div>
            </main>
        </div>
    </body>
</html>