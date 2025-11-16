@extends('layouts.app')

@section('title', 'About Us')

@section('sidebar')
    @parent
    <p>About page specific sidebar content.</p>
@endsection

@section('content')
    <h1>About Our Company</h1>
    <p>This is the about page, demonstrating template inheritance and section overriding.</p>
@endsection
