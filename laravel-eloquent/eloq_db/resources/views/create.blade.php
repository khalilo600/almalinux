<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Create article</title>
</head>
<body>
    <h1>Create article</h1>
    <form action="/articles" method="POST">
        @csrf
        <label for="title">Title:</label>
        <input type="text" id="title" name="title" required><br><br>

        <label for="body">Body:</label>
        <textarea id="body" name="body" required></textarea><br><br>

        <label for="user_id">Author ID:</label>
        <input type="number" id="user_id" name="user_id" required><br><br>

        <input type="submit" value="Create Article">
</body>
</html>
