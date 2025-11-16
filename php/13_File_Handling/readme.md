# 13 File Handling

PHP has several functions for creating, reading, uploading, and editing files.

## Reading a File

### `readfile()`

The `readfile()` function reads a file and writes it to the output buffer. It returns the number of bytes read on success.

```php
echo readfile("webdictionary.txt");
```

### `fopen()`, `fread()`, `fclose()`

*   `fopen()`: Opens a file or URL.
*   `fread()`: Reads from an open file.
*   `fclose()`: Closes an open file.

`fopen()` takes two arguments: the filename and the mode. The mode specifies what you want to do with the file (e.g., read, write, append).

| Mode | Description |
| :---: | :--- |
| `r` | Read only. Starts at the beginning of the file. |
| `w` | Write only. Opens and clears the contents of file; or creates a new file if it doesn't exist. |
| `a` | Append. Opens and writes to the end of the file or creates a new file if it doesn't exist. |
| `x` | Creates a new file for write only. Returns `FALSE` and an error if file already exists. |
| `r+`| Read/Write. Starts at the beginning of the file. |
| `w+`| Read/Write. Opens and clears the contents of file; or creates a new file if it doesn't exist. |
| `a+`| Read/Append. Preserves file content by writing to the end of the file. |
| `x+`| Creates a new file for read/write. Returns `FALSE` and an error if file already exists. |

```php
$myfile = fopen("webdictionary.txt", "r") or die("Unable to open file!");
echo fread($myfile, filesize("webdictionary.txt"));
fclose($myfile);
```

### `file_get_contents()`

This is the preferred way to read the contents of a file into a string.

```php
$homepage = file_get_contents("http://www.example.com");
echo $homepage;
```

## Writing to a File

### `fwrite()`

The `fwrite()` function writes to an open file.

```php
$myfile = fopen("newfile.txt", "w") or die("Unable to open file!");
$txt = "John Doe\n";
fwrite($myfile, $txt);
$txt = "Jane Doe\n";
fwrite($myfile, $txt);
fclose($myfile);
```

### `file_put_contents()`

This is the preferred way to write a string to a file. It is equivalent to calling `fopen()`, `fwrite()`, and `fclose()` successively.

```php
$file = 'people.txt';
// Append a new person to the file
$current = file_get_contents($file);
$current .= "John Smith\n";
file_put_contents($file, $current);
```

```