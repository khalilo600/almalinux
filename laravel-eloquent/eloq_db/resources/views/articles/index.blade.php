<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>All Articles</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }
        .btn {
            background-color: #007bff;
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
        }
        .article-list {
            list-style: none;
            padding: 0;
        }
        .article-item {
            border: 1px solid #ddd;
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 5px;
        }
        .article-item h2 {
            margin-top: 0;
        }
        .article-meta {
            color: #666;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>All Articles</h1>
        <a href="/articles/create" class="btn">Create Article</a>
    </div>

    <ul class="article-list">
        @foreach ($articles as $article)
            <li class="article-item">
                <h2>{{ $article->title }}</h2>
                <p class="article-meta">By {{ $article->user->name }} | {{ $article->min_to_read }} min read</p>
                <p>{{ $article->excerpt }}</p>
                <a href="/articles/{{ $article->id }}">Read more</a>
            </li>
        @endforeach
    </ul>
</body>
</html>
