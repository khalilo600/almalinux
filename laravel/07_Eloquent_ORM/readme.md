# 07 Eloquent ORM

Eloquent is Laravel's powerful Object-Relational Mapper (ORM). It provides an elegant, ActiveRecord implementation for working with your database. Each database table has a corresponding "Model" that is used to interact with that table.

## 1. Defining Models

Eloquent models are typically stored in the `app/Models` directory. Each model class extends `Illuminate\Database\Eloquent\Model`.

```php
// app/Models/Product.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    // The table associated with the model. If not specified, Laravel assumes
    // the plural form of the model name (e.g., 'products' for 'Product').
    protected $table = 'products';

    // The primary key associated with the table. Default is 'id'.
    protected $primaryKey = 'id';

    // Indicates if the model should be timestamped. Default is true.
    public $timestamps = true;

    // The attributes that are mass assignable.
    protected $fillable = [
        'name',
        'description',
        'price',
    ];

    // The attributes that should be hidden for serialization.
    protected $hidden = [
        // 'password',
    ];

    // The attributes that should be cast to native types.
    protected $casts = [
        'price' => 'float',
    ];
}
```

## 2. Basic CRUD Operations

### a. Create

```php
use App\Models\Product;

// Method 1: Create and save
$product = new Product;
$product->name = 'New Gadget';
$product->description = 'A cool new gadget.';
$product->price = 99.99;
$product->save();

// Method 2: Mass assignment (requires $fillable in model)
$product = Product::create([
    'name' => 'Super Widget',
    'description' => 'An amazing widget.',
    'price' => 19.99,
]);
```

### b. Read (Retrieving Models)

*   `all()`: Retrieve all models from the database.
*   `find($id)`: Retrieve a single model by its primary key.
*   `findOrFail($id)`: Retrieve a single model by its primary key, throwing an exception if not found.
*   `where('column', 'operator', 'value')->get()`: Retrieve models matching a query.
*   `first()`: Retrieve the first model matching the query.
*   `firstOrFail()`: Retrieve the first model matching the query, throwing an exception if not found.

```php
// Retrieve all products
$products = Product::all();

// Find a product by its ID
$product = Product::find(1);

// Find a product by name
$product = Product::where('name', 'Laptop')->first();

// Get all products with price > 50
$expensiveProducts = Product::where('price', '>', 50)->get();
```

### c. Update

```php
// Method 1: Retrieve, modify, save
$product = Product::find(1);
$product->price = 1500.00;
$product->save();

// Method 2: Mass update (requires $fillable in model)
Product::where('name', 'Mouse')->update(['price' => 30.00]);
```

### d. Delete

```php
// Method 1: Retrieve and delete
$product = Product::find(1);
$product->delete();

// Method 2: Delete by primary key
Product::destroy(2);

// Method 3: Delete by query
Product::where('price', '<', 10)->delete();
```

## 3. Relationships

Eloquent makes it easy to define and work with relationships between your models.

### a. One-to-One

```php
// User model
public function phone()
{
    return $this->hasOne(Phone::class);
}

// Phone model
public function user()
{
    return $this->belongsTo(User::class);
}
```

### b. One-to-Many

```php
// Post model
public function comments()
{
    return $this->hasMany(Comment::class);
}

// Comment model
public function post()
{
    return $this->belongsTo(Post::class);
}
```

### c. Many-to-Many

```php
// User model
public function roles()
{
    return $this->belongsToMany(Role::class);
}

// Role model
public function users()
{
    return $this->belongsToMany(User::class);
}
```

## 4. Query Scopes

Query scopes allow you to define common sets of constraints that you may easily re-use throughout your application.

```php
// app/Models/Product.php
class Product extends Model
{
    // ...
    public function scopeExpensive($query)
    {
        return $query->where('price', '>', 100);
    }
}

// Usage
$expensiveProducts = Product::expensive()->get();
```

## 5. Accessors & Mutators

Accessors transform Eloquent attribute values when they are accessed. Mutators transform Eloquent attribute values when they are set.

```php
// app/Models/User.php
class User extends Model
{
    // Accessor for full_name
    protected function fullName(): Attribute
    {
        return Attribute::make(
            get: fn (string $value, array $attributes) => $attributes['first_name'] . ' ' . $attributes['last_name'],
        );
    }

    // Mutator for password
    protected function password(): Attribute
    {
        return Attribute::make(
            set: fn (string $value) => bcrypt($value),
        );
    }
}
```
