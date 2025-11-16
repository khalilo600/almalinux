<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckAge
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // This example assumes 'age' is passed as a query parameter or form input.
        // In a real application, you might get user's age from a database or session.
        $age = $request->input('age');

        if ($age === null || $age < 18) {
            // Redirect to home if age is not provided or less than 18
            return redirect('/')->with('error', 'You must be 18 or older to access this page.');
        }

        return $next($request); // Continue processing the request
    }
}
