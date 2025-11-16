<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $electronics = Category::firstOrCreate(['name' => 'Electronics']);
        $books = Category::firstOrCreate(['name' => 'Books']);

        Product::create([
            'name' => 'Laptop',
            'description' => 'Powerful laptop for work and gaming.',
            'price' => 1200.00,
            'category_id' => $electronics->id,
        ]);

        Product::create([
            'name' => 'Mouse',
            'description' => 'Ergonomic wireless mouse.',
            'price' => 25.50,
            'category_id' => $electronics->id,
        ]);

        Product::create([
            'name' => 'The Great Novel',
            'description' => 'A captivating story.',
            'price' => 15.99,
            'category_id' => $books->id,
        ]);
    }
}
