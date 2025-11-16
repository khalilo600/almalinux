@extends('layouts.app')

@section('title', 'Contact Us')

@section('content')
    <h1>Contact Us</h1>
    <p>You can reach us at: {{ $email }}</p>
    <p>This view was rendered directly from a route using `Route::view`.</p>
@endsection
