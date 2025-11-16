@extends('layouts.app')

@section('title', $title)

@section('content')
    <h1>{{ $title }}</h1>
    <p>{{ $message }}</p>
    <p>Copyright &copy; {{ $year }}</p>
    <p>We are learning about controllers and views!</p>
@endsection