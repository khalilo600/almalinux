<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PageController extends Controller
{
    public function home()
    {
        $user = (object)['name' => 'Alice', 'is_admin' => true];
        $products = [
            (object)['id' => 1, 'name' => 'Laptop', 'price' => 1200],
            (object)['id' => 2, 'name' => 'Mouse', 'price' => 25],
        ];
        return view('home', compact('user', 'products'));
    }

    public function about()
    {
        return view('about');
    }

    public function greeting($name)
    {
        return view('greeting', ['name' => $name]);
    }
}
