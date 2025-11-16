<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Post</title>
</head>
<body>
    <h1>Edit Post {{ $post->id }}</h1>
    @if ($errors->any())
        <div style="color: red;">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif
    <form action="{{ route('posts.update', $post->id) }}" method="POST">
        @csrf
        @method('PUT')
        <label for="title">Title:</label><br>
        <input type="text" id="title" name="title" value="{{ old('title', $post->title) }}"><br><br>
        <label for="content">Content:</label><br>
        <textarea id="content" name="content">{{ old('content', $post->content) }}</textarea><br><br>
        <button type="submit">Update</button>
    </form>
    <a href="{{ route('posts.show', $post->id) }}">Cancel</a>
</body>
</html>
