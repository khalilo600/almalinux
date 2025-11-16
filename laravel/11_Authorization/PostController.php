<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use Illuminate\Support\Facades\Auth;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::all();
        return view('posts.index', compact('posts'));
    }

    public function create()
    {
        $this->authorize('create', Post::class); // Authorize 'create' action on Post model
        return view('posts.create');
    }

    public function store(Request $request)
    {
        $this->authorize('create', Post::class); // Authorize 'create' action on Post model

        $validated = $request->validate([
            'title' => 'required|max:255',
            'content' => 'required',
        ]);

        Auth::user()->posts()->create($validated); // Associate post with current user

        return redirect()->route('posts.index')->with('success', 'Post created successfully!');
    }

    public function show(Post $post)
    {
        $this->authorize('view', $post); // Authorize 'view' action on specific post
        return view('posts.show', compact('post'));
    }

    public function edit(Post $post)
    {
        $this->authorize('update', $post); // Authorize 'update' action on specific post
        return view('posts.edit', compact('post'));
    }

    public function update(Request $request, Post $post)
    {
        $this->authorize('update', $post); // Authorize 'update' action on specific post

        $validated = $request->validate([
            'title' => 'required|max:255',
            'content' => 'required',
        ]);

        $post->update($validated);

        return redirect()->route('posts.show', $post)->with('success', 'Post updated successfully!');
    }

    public function destroy(Post $post)
    {
        $this->authorize('delete', $post); // Authorize 'delete' action on specific post
        $post->delete();
        return redirect()->route('posts.index')->with('success', 'Post deleted successfully!');
    }
}
