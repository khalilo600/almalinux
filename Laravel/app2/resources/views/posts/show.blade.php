@extends('layouts.app')

@section('title', $post->title)

@section('content')
    <h1>{{ $post->title }}</h1>
    <p>{{ $post->body }}</p>
    <p>Created at: {{ $post->created_at->format('M d, Y H:i') }}</p>

    <p>
        @can('update', $post) {{-- Check if user can update this specific post --}}
            <a href="{{ route('posts.edit', $post->id) }}">Edit Post</a> |
        @endcan
        @can('delete', $post) {{-- Check if user can delete this specific post --}}
            <form action="{{ route('posts.destroy', $post->id) }}" method="POST" style="display:inline;">
                @csrf
                @method('DELETE')
                <button type="submit" onclick="return confirm('Are you sure?')">Delete Post</button> |
            </form>
        @endcan
        <a href="{{ route('posts.index') }}">Back to Posts</a>
    </p>
@endsection