<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post; // Assuming a Post model exists

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // In a real app, you'd fetch posts from the database
        $posts = [
            (object)['id' => 1, 'title' => 'First Post', 'content' => 'This is the content of the first post.'],
            (object)['id' => 2, 'title' => 'Second Post', 'content' => 'This is the content of the second post.'],
        ];
        return view('posts.index', ['posts' => $posts]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('posts.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validate the request
        $request->validate([
            'title' => 'required|max:255',
            'content' => 'required',
        ]);

        // In a real app, you'd save to the database
        // Post::create($request->all());

        return redirect()->route('posts.index')->with('success', 'Post created successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        // In a real app, you'd fetch the post from the database
        $post = (object)['id' => $id, 'title' => "Post {$id}", 'content' => "Content for post {$id}." ];
        return view('posts.show', ['post' => $post]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        // In a real app, you'd fetch the post from the database
        $post = (object)['id' => $id, 'title' => "Post {$id}", 'content' => "Content for post {$id}." ];
        return view('posts.edit', ['post' => $post]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // Validate and update the post
        $request->validate([
            'title' => 'required|max:255',
            'content' => 'required',
        ]);
        // Post::find($id)->update($request->all());

        return redirect()->route('posts.show', $id)->with('success', 'Post updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // Post::destroy($id);
        return redirect()->route('posts.index')->with('success', 'Post deleted successfully!');
    }
}
