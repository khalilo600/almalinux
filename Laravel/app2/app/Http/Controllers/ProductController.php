<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the products.
     *
     * @return \Illuminate\View\View
     */
    public function index()
    {
        // In a real application, you would fetch products from a database.
        // For this example, we'll use a hardcoded array of products.
        $products = [
            ['id' => 1, 'name' => 'Laptop', 'price' => 1200],
            ['id' => 2, 'name' => 'Mouse', 'price' => 25],
            ['id' => 3, 'name' => 'Keyboard', 'price' => 75],
            ['id' => 4, 'name' => 'Monitor', 'price' => 300],
        ];

        // Pass the products data to the 'products.index' view.
        // The 'compact' helper is a convenient way to create an associative array
        // where the keys are the variable names and the values are the variable's content.
        return view('products.index', compact('products'));
    }
}
