# 08 Forms and Validation

Forms are essential for user interaction in web applications. Laravel provides powerful tools for handling form submissions, including robust validation, old input flashing, and error display.

## 1. Basic Form Setup

### a. HTML Form

Create a simple HTML form in a Blade view.

```html
<!-- resources/views/contact.blade.php -->
<form method="POST" action="/contact">
    @csrf {{-- CSRF protection --}}
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" value="{{ old('name') }}">
    @error('name')
        <div style="color: red;">{{ $message }}</div>
    @enderror
    <br>
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" value="{{ old('email') }}">
    @error('email')
        <div style="color: red;">{{ $message }}</div>
    @enderror
    <br>
    <button type="submit">Submit</button>
</form>
```

*   `@csrf`: This Blade directive generates a hidden CSRF token input field, protecting your application from cross-site request forgery attacks.
*   `{{ old('field_name') }}`: This helper function retrieves the old input value for a field, useful for re-populating forms after a validation error.
*   `@error('field_name') ... @enderror`: This Blade directive displays validation error messages for a specific field.

### b. Route and Controller

Define a route to display the form and another to handle its submission.

```php
// routes/web.php
use App\Http\Controllers\ContactController;

Route::get('/contact', [ContactController::class, 'showForm'])->name('contact.form');
Route::post('/contact', [ContactController::class, 'submitForm'])->name('contact.submit');
```

```php
// app/Http/Controllers/ContactController.php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function showForm()
    {
        return view('contact');
    }

    public function submitForm(Request $request)
    {
        // Validation logic will go here
        // ...
        return 'Form submitted successfully!';
    }
}
```

## 2. Validation

Laravel provides a powerful and convenient way to validate incoming HTTP requests.

### a. Basic Validation in Controller

You can validate requests directly in your controller methods using the `validate` method available on the `Illuminate\Http\Request` object.

```php
// app/Http/Controllers/ContactController.php
public function submitForm(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|max:255',
        'email' => 'required|email',
        'message' => 'required|min:10',
    ]);

    // If validation passes, the code below will execute
    // If validation fails, Laravel automatically redirects back to the previous page
    // with errors and old input flashed to the session.

    // Process the validated data
    // ...

    return redirect()->route('contact.form')->with('success', 'Your message has been sent!');
}
```

### b. Available Validation Rules

Laravel includes a large variety of validation rules, such as:

*   `required`: The field must be present and not empty.
*   `email`: The field must be a valid email address.
*   `min:value`, `max:value`: The field must have a minimum/maximum value or length.
*   `unique:table,column`: The field must be unique in the given database table.
*   `confirmed`: The field must have a matching `foo_confirmation` field.
*   `numeric`: The field must be numeric.
*   `image`: The field must be an image (jpeg, png, bmp, gif, svg, webp).

You can chain multiple rules using the `|` character.

### c. Displaying Validation Errors

After validation fails, Laravel automatically redirects the user back to their previous location. The errors are automatically "flashed" to the session, and the `$errors` variable is made available in all your views.

```html
<!-- resources/views/contact.blade.php -->
@if ($errors->any())
    <div class="alert alert-danger">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif
```

You can also display errors for specific fields using the `@error` Blade directive.

## 3. Form Requests

For larger applications, you might want to centralize your validation logic. Laravel allows you to create "Form Request" classes for this purpose.

### a. Creating a Form Request

```bash
php artisan make:request StoreContactRequest
```

This creates `app/Http/Requests/StoreContactRequest.php`.

### b. Defining Rules and Authorization

```php
// app/Http/Requests/StoreContactRequest.php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Set to true if all users can submit this form
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'name' => 'required|max:255',
            'email' => 'required|email',
            'message' => 'required|min:10',
        ];
    }
}
```

### c. Using Form Requests in Controllers

Instead of injecting the generic `Request` object, inject your custom Form Request. Laravel will automatically validate the incoming request using the rules defined in your Form Request class.

```php
// app/Http/Controllers/ContactController.php
use App\Http\Requests\StoreContactRequest;

public function submitForm(StoreContactRequest $request)
{
    // Validation has already passed at this point
    $validated = $request->validated(); // Get only the validated data

    // Process the validated data
    // ...

    return redirect()->route('contact.form')->with('success', 'Your message has been sent!');
}
```
