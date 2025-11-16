<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::all()->random()->id,
            'title' => fake()->unique()->sentence(),
            'excerpt' => fake()->paragraphs(nb: 2, asText: true),
            'description' => fake()->paragraphs(nb: 3, asText: true),
            'is_published' => fake()->boolean(chanceOfGettingTrue: 80),
            'min_to_read' => fake()->randomNumber(nbDigits: 1, strict: true),
        ];
    }
}
