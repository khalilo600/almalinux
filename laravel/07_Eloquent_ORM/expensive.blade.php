<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Expensive Products</title>
</head>
<body>
    <h1>Expensive Products (> $100)</h1>
    <ul>
        @foreach ($products as $product)
            <li>{{ $product->name }} - {{ $product->formatted_price }}</li>
        @endforeach
    </ul>
    <a href="/products">Back to All Products</a>
</body>
</html>
