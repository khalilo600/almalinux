<?php

namespace App\Services;

class MyService
{
    public function doSomething()
    {
        return "MyService is doing something!";
    }

    public function doSomethingElse(string $param)
    {
        return "MyService is doing something else with: {$param}";
    }
}
