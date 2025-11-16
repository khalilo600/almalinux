@extends('layouts.app')

@section('title', 'Homepage')

@section('content')
    <h1>Welcome to the Homepage!</h1>

    @if ($user->is_admin)
        <p>Hello, Admin {{ $user->name }}!</p>
    @else
        <p>Hello, {{ $user->name }}!</p>
    @endif

    <h2>Products:</h2>
    @if (count($products) > 0)
        <ul>
            @foreach ($products as $product)
                <li>{{ $product->name }} - ${{ $product->price }}</li>
            @endforeach
        </ul>
    @else
        <p>No products available.</p>
    @endif

    @for ($i = 0; $i < 3; $i++)
        <p>Loop iteration: {{ $i }}</p>
    @endfor
@endsection
