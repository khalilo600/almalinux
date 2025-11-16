@extends('layouts.app')

@section('title', 'All Posts')

@section('content')
    <h1>All Posts</h1>

    @auth {{-- Only show create link if user is authenticated --}}
        <a href="{{ route('posts.create') }}">Create New Post</a>
    @endauth

    @if (count($posts) > 0)
        <ul>
            @foreach ($posts as $post)
                <li>
                    <a href="{{ route('posts.show', $post->id) }}">{{ $post->title }}</a>
                    <p>{{ Str::limit($post->body, 100) }}</p>

                    @can('update', $post) {{-- Check if user can update this specific post --}}
                        <a href="{{ route('posts.edit', $post->id) }}">Edit</a>
                    @endcan

                    @can('delete', $post) {{-- Check if user can delete this specific post --}}
                        <form action="{{ route('posts.destroy', $post->id) }}" method="POST" style="display:inline;">
                            @csrf
                            @method('DELETE')
                            <button type="submit" onclick="return confirm('Are you sure?')">Delete</button>
                        </form>
                    @endcan
                </li>
            @endforeach
        </ul>
    @else
        <p>No posts available yet.
            @auth
                <a href="{{ route('posts.create') }}">Create one!</a>
            @endauth
        </p>
    @endif
@endsection