@extends('layouts.app')

@section('title', 'Greeting')

@section('content')
    <h1>Greeting Page</h1>
    <p>Hello, {{ $name }}!</p>
    <p>This view was passed data from the controller.</p>
@endsection
