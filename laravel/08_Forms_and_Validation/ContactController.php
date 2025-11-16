<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Requests\StoreContactRequest; // Import the Form Request

class ContactController extends Controller
{
    public function showForm()
    {
        return view('contact');
    }

    public function submitForm(StoreContactRequest $request) // Inject the Form Request
    {
        // Validation has already been handled by StoreContactRequest
        $validated = $request->validated(); // Get only the validated data

        // In a real app, you'd save to DB, send email, etc.
        // For demonstration, we'll just flash a success message.
        return redirect()->route('contact.form')->with('success', 'Your message has been sent successfully!');
    }
}
