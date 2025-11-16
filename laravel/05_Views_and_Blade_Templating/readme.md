# 05 Views and Blade Templating

Views are the "V" in Laravel's MVC architecture. They contain the HTML served by your application and separate your controller logic from your presentation logic. Laravel's powerful templating engine, Blade, makes working with views a joy.

## 1. Creating Views

Views are typically stored in the `resources/views` directory. A view file usually has a `.blade.php` extension (e.g., `resources/views/welcome.blade.php`).

```html
<!-- resources/views/greeting.blade.php -->
<h1>Hello, {{ $name }}</h1>
<p>This is a simple view.</p>
```

## 2. Returning Views from Routes or Controllers

You can return views directly from routes or from controller methods.

### From a Route

```php
// routes/web.php
Route::get('/greeting/{name}', function ($name) {
    return view('greeting', ['name' => $name]);
});
```

### From a Controller

```php
// app/Http/Controllers/UserController.php
public function showProfile($id)
{
    $user = User::find($id);
    return view('user.profile', ['user' => $user]);
}
```

## 3. Blade Templating Engine

Blade is the simple, yet powerful templating engine included with Laravel. Unlike other popular PHP templating engines, Blade does not restrict you from using plain PHP code in your views. In fact, all Blade views are compiled into plain PHP code and cached until they are modified, meaning Blade adds virtually zero overhead to your application.

### a. Displaying Data

Echo data using double curly braces:

```html
Hello, {{ $name }}!
The current time is {{ date('H:i:s') }}.
```

### b. Control Structures

Blade provides convenient shortcuts for common PHP control structures.

*   **If Statements:**
    ```html
    @if (Auth::check())
        Welcome, {{ Auth::user()->name }}
    @else
        Please log in.
    @endif

    @unless (Auth::check())
        You are not signed in.
    @endunless
    ```

*   **Loops:**
    ```html
    @foreach ($users as $user)
        <p>This is user {{ $user->id }}</p>
    @endforeach

    @for ($i = 0; $i < 10; $i++)
        The current value is {{ $i }}
    @endfor
    ```

### c. Template Inheritance

Blade's template inheritance makes it easy to define a master "layout" template and then extend it in child views.

*   **Defining a Layout (`resources/views/layouts/app.blade.php`)**

    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <title>App Name - @yield('title')</title>
    </head>
    <body>
        @section('sidebar')
            This is the master sidebar.
        @show

        <div class="container">
            @yield('content')
        </div>
    </body>
    </html>
    ```
    *   `@yield('title')`: Defines a section that child templates can override.
    *   `@section('sidebar') ... @show`: Defines a section with default content that child templates can override or append to.

*   **Extending a Layout (`resources/views/child.blade.php`)**

    ```html
    @extends('layouts.app')

    @section('title', 'Page Title')

    @section('sidebar')
        @parent {{-- Keep the master sidebar content --}}
        <p>This is appended to the master sidebar.</p>
    @endsection

    @section('content')
        <p>This is my body content.</p>
    @endsection
    ```
    *   `@extends('layouts.app')`: Specifies the parent layout.
    *   `@section('title', 'Page Title')`: Overrides the `title` section.
    *   `@parent`: Includes the content from the parent's section.

### d. Including Sub-Views

You can include other Blade views into a view using the `@include` directive.

```html
<div>
    @include('shared.errors')
    <form>
        <!-- Form Contents -->
    </form>
</div>
```

## 4. Passing Data to Views

Data can be passed to views as an array or using the `with()` method.

```php
// Array
return view('greeting', ['name' => 'James']);

// with() method
return view('greeting')->with('name', 'James');
```
