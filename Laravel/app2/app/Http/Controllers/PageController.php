<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PageController extends Controller
{
    public function about()
    {
        $data = [
            'title' => 'About Our Awesome Application',
            'message' => 'We are building something amazing with Laravel!',
            'year' => date('Y') // Example of dynamic data
        ];
        return view('about', $data); // Pass the $data array to the view
    }
}
