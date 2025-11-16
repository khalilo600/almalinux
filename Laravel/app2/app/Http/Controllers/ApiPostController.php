<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth; // For associating posts with users
use App\Http\Resources\PostResource; // Add this line

class ApiPostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $posts = Post::all();
        return PostResource::collection($posts); // Use PostResource::collection for a collection of posts
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'body' => 'required|string',
        ]);

        // Associate the post with the currently authenticated user (if using API authentication)
        $validatedData['user_id'] = Auth::id();

        $post = Post::create($validatedData);
        return new PostResource($post); // Use new PostResource for a single post, 201 Created is default for store
    }

    /**
     * Display the specified resource.
     */
    public function show(Post $post)
    {
        return new PostResource($post); // Use new PostResource for a single post
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Post $post)
    {
        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'body' => 'required|string',
        ]);

        $post->update($validatedData);
        return new PostResource($post); // Use new PostResource for a single post
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Post $post)
    {
        $post->delete();
        return response()->json(null, 204); // 204 No Content
    }
}
