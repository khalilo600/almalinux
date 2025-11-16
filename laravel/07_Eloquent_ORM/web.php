<?php

use Illuminate\Support\Facades\Route;
use App\Models\Product;
use App\Models\Category;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

Route::get('/products', function () {
    $products = Product::all(); // Retrieve all products
    return view('products.index', ['products' => $products]);
});

Route::get('/products/{id}', function ($id) {
    $product = Product::findOrFail($id); // Find product by ID or throw 404
    return view('products.show', ['product' => $product]);
});

Route::get('/expensive-products', function () {
    $expensiveProducts = Product::expensive()->get(); // Using a query scope
    return view('products.expensive', ['products' => $expensiveProducts]);
});

Route::get('/categories/{id}/products', function ($id) {
    $category = Category::findOrFail($id);
    $products = $category->products; // Accessing related products
    return view('categories.products', ['category' => $category, 'products' => $products]);
});

Route::get('/create-product', function () {
    // Example of creating a product
    $newProduct = Product::create([
        'name' => 'New Item',
        'description' => 'A newly created item.',
        'price' => 50.00,
        'category_id' => Category::first()->id, // Assign to an existing category
    ]);
    return "Product '{$newProduct->name}' created with ID: {$newProduct->id}";
});

Route::get('/update-product/{id}', function ($id) {
    $product = Product::find($id);
    if ($product) {
        $product->price = 199.99;
        $product->save();
        return "Product '{$product->name}' updated. New price: {$product->formatted_price}"; // Using accessor
    }
    return "Product not found.";
});

Route::get('/delete-product/{id}', function ($id) {
    $product = Product::find($id);
    if ($product) {
        $product->delete();
        return "Product '{$product->name}' deleted.";
    }
    return "Product not found.";
});
