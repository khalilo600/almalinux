<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use MyService; // Use the alias

class TestController extends Controller
{
    public function testFacades()
    {
        $result1 = MyService::doSomething();
        $result2 = MyService::doSomethingElse('a custom parameter');
        return "Result 1: {$result1}<br>Result 2: {$result2}";
    }
}
