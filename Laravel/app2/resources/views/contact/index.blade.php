@extends('layouts.app')

@section('title', 'Contact Us')

@section('content')
    <h1>Contact Us</h1>

    <p>Have a question or want to get in touch? Fill out the form below!</p>

    <form action="/contact" method="POST">
        @csrf <!-- Blade directive for CSRF protection -->
        <div>
            <label for="name">Name:</label><br>
            <input type="text" id="name" name="name" value="{{ old('name') }}" required>
        </div>
        <br>
        <div>
            <label for="email">Email:</label><br>
            <input type="email" id="email" name="email" value="{{ old('email') }}" required>
        </div>
        <br>
        <div>
            <label for="message">Message:</label><br>
            <textarea id="message" name="message" rows="5" required>{{ old('message') }}</textarea>
        </div>
        <br>
        <button type="submit">Send Message</button>
    </form>

    <p><a href="{{ route('products.index') }}">View Our Products</a></p>
@endsection