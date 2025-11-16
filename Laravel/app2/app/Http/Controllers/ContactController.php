<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log; // Add this line

class ContactController extends Controller
{
    /**
     * Display the contact form.
     *
     * @return \Illuminate\View\View
     */
    public function index()
    {
        // Simply return the 'contact.index' view, which will contain our form.
        return view('contact.index');
    }

    /**
     * Handle the contact form submission.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        // Validate the incoming request data
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string',
        ]);

        // For now, we'll just log the contact form data.
        // In a real application, you would send an email here.
        Log::info('Contact Form Submission:', $validatedData);

        // Redirect back to the contact form with a success message
        return redirect()->route('contact.index')->with('success', 'Your message has been sent successfully!');
    }
}
