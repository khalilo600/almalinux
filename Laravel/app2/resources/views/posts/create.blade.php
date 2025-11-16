@extends('layouts.app')

@section('title', 'Create New Post')

@section('content')
    <h1>Create New Post</h1>

    <form action="{{ route('posts.store') }}" method="POST">
        @csrf
        <div>
            <label for="title">Title:</label><br>
            <input type="text" id="title" name="title" value="{{ old('title') }}" required>
        </div>
        <br>
        <div>
            <label for="body">Body:</label><br>
            <textarea id="body" name="body" rows="10" required>{{ old('body') }}</textarea>
        </div>
        <br>
        <button type="submit">Create Post</button>
    </form>

    <p><a href="{{ route('posts.index') }}">Back to Posts</a></p>
@endsection