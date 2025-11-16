<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Article;
class ArticleController extends Controller
{
    public function index()
    {
        $articles = Article::with('user')->get();
        return view('articles.index', ['articles' => $articles]);
    }

    public function create()
    {
        return view('articles.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string',
            'description' => 'required|string',
            'is_published' => 'required|boolean',
            'min_to_read' => 'required|integer|min:1',
        ]);

        $article = \App\Models\Article::create($validated);

        return redirect('/articles');
    }

    public function show($id)
    {
        $article = \App\Models\Article::with('user')->findOrFail($id);
        return view('articles.show', ['article' => $article]);
    }

    public function edit($id)
    {
        $article = \App\Models\Article::findOrFail($id);
        return view('articles.edit', ['article' => $article]);
    }
}
