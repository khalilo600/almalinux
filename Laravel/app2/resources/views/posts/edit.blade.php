@extends('layouts.app')

@section('title', 'Edit Post: ' . $post->title)

@section('content')
    <h1>Edit Post</h1>

    <form action="{{ route('posts.update', $post->id) }}" method="POST">
        @csrf
        @method('PUT') <!-- Use PUT method for updates -->
        <div>
            <label for="title">Title:</label><br>
            <input type="text" id="title" name="title" value="{{ old('title', $post->title) }}" required>
        </div>
        <br>
        <div>
            <label for="body">Body:</label><br>
            <textarea id="body" name="body" rows="10" required>{{ old('body', $post->body) }}</textarea>
        </div>
        <br>
        <button type="submit">Update Post</button>
    </form>

    <p><a href="{{ route('posts.show', $post->id) }}">Cancel</a> | <a href="{{ route('posts.index') }}">Back to Posts</a></p>
@endsection