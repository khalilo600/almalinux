<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Get all artilces</title>
</head>
<body>
    <h1>All Articles</h1>
    <ul>
        @foreach ($articles as $article)
            <li>
                <h2>{{ $article->title }}</h2>
                <p>{{ $article->body }}</p>
                <p>Author: {{ $article->user->name }}</p>
            </li>
        @endforeach
    </ul>
</body>
</html>
