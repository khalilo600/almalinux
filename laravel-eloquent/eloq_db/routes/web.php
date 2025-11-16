<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ArticleController;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Http\Response;


Route::get('/', function () {
    return redirect('/articles');
});

Route::get('/articles', [App\Http\Controllers\ArticleController::class, 'index']);
Route::get('/articles/create', [App\Http\Controllers\ArticleController::class, 'create']);
Route::post('/articles', [App\Http\Controllers\ArticleController::class, 'store']);
Route::get('/articles/{id}', [App\Http\Controllers\ArticleController::class, 'show']);
Route::get('/articles/{id}/edit', [App\Http\Controllers\ArticleController::class, 'edit']);

// create a route to get all articles with their associated user
// Route::get('/articles', function () {
//     $articles = App\Models\Article::with('user')->get();
//     return response()->json($articles);
// });

// Route::get('/articles', function () {
//     $articles = App\Models\Article::with('user')->get();
//     return view('articles.index', ['articles' => $articles]);
// });

// Route::get('/articles/create', function () {
//     return view('articles.create');
// });

// Route::post('/articles', function (Illuminate\Http\Request $request) {
//     $validated = $request->validate([
//         'user_id' => 'required|exists:users,id',
//         'title' => 'required|string|max:255',
//         'excerpt' => 'required|string',
//         'description' => 'required|string',
//         'is_published' => 'required|boolean',
//         'min_to_read' => 'required|integer|min:1',
//     ]);

//     $article = App\Models\Article::create($validated);

//     return redirect('/articles');
// });
