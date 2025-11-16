<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product; // Assuming a Product model

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create([
            'name' => 'Laptop',
            'description' => 'Powerful laptop for work and gaming.',
            'price' => 1200.00,
        ]);

        Product::create([
            'name' => 'Mouse',
            'description' => 'Ergonomic wireless mouse.',
            'price' => 25.50,
        ]);

        Product::create([
            'name' => 'Keyboard',
            'description' => 'Mechanical keyboard with RGB lighting.',
            'price' => 75.00,
        ]);
    }
}
