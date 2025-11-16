@extends('layouts.app')

@section('title', 'Our Products')

@section('content')
    <h1>Our Products</h1>

    @if (count($products) > 0)
        <ul>
            @foreach ($products as $product)
                <li>{{ $product['name'] }} - ${{ $product['price'] }}</li>
            @endforeach
        </ul>
    @else
        <p>No products available at the moment.</p>
    @endif

    <p><a href="{{ route('about') }}">Go to About Us</a></p>
@endsection