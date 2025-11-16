<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User; // Add this line

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Post>
 */
class PostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // Automatically create a user if one doesn't exist
            'title' => $this->faker->sentence(),
            'body' => $this->faker->paragraphs(3, true), // Generate 3 paragraphs, as a string
        ];
    }
}
