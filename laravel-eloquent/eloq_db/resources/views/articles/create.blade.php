<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Create Article</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        form {
            display: flex;
            flex-direction: column;
        }
        label {
            margin-top: 10px;
            font-weight: bold;
        }
        input, textarea, select {
            padding: 8px;
            margin-top: 5px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        button {
            margin-top: 20px;
            padding: 10px;
            background-color: #28a745;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .error {
            color: red;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <h1>Create New Article</h1>

    @if ($errors->any())
        <div class="error">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="/articles" method="POST">
        @csrf

        <label for="user_id">Author</label>
        <select name="user_id" id="user_id" required>
            <option value="">Select an author</option>
            @foreach (\App\Models\User::all() as $user)
                <option value="{{ $user->id }}">{{ $user->name }}</option>
            @endforeach
        </select>

        <label for="title">Title</label>
        <input type="text" name="title" id="title" required value="{{ old('title') }}">

        <label for="excerpt">Excerpt</label>
        <textarea name="excerpt" id="excerpt" required>{{ old('excerpt') }}</textarea>

        <label for="description">Description</label>
        <textarea name="description" id="description" required>{{ old('description') }}</textarea>

        <label for="is_published">Published</label>
        <input type="checkbox" name="is_published" id="is_published" value="1" {{ old('is_published') ? 'checked' : '' }}>

        <label for="min_to_read">Minutes to Read</label>
        <input type="number" name="min_to_read" id="min_to_read" min="1" required value="{{ old('min_to_read', 1) }}">

        <button type="submit">Create Article</button>
    </form>
</body>
</html>
