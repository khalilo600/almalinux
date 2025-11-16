<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>{{ $article->title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        .article-header {
            margin-bottom: 30px;
        }
        .meta {
            color: #666;
            font-size: 0.9em;
        }
        .btn {
            display: inline-block;
            padding: 10px 20px;
            margin-right: 10px;
            text-decoration: none;
            border-radius: 4px;
        }
        .btn-edit {
            background-color: #ffc107;
            color: black;
        }
        .btn-back {
            background-color: #6c757d;
            color: white;
        }
    </style>
</head>
<body>
    <div class="article-header">
        <h1>{{ $article->title }}</h1>
        <p class="meta">By {{ $article->user->name }} | {{ $article->min_to_read }} min read</p>
    </div>

    <div class="content">
        <h3>Excerpt</h3>
        <p>{{ $article->excerpt }}</p>

        <h3>Description</h3>
        <p>{{ $article->description }}</p>

        <p><strong>Status:</strong> {{ $article->is_published ? 'Published' : 'Draft' }}</p>
    </div>

    <div class="actions">
        <a href="/articles/{{ $article->id }}/edit" class="btn btn-edit">Edit</a>
        <a href="/articles" class="btn btn-back">Back</a>
    </div>
</body>
</html>
