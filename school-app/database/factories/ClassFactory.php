<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SchoolClass>
 */
class ClassFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'name' => 'Grade ' . fake()->numberBetween(1, 12),
        'section' => fake()->randomElement(['A', 'B', 'C']),
        'year' => now()->year,
        'teacher_id' => \App\Models\Teacher::inRandomOrder()->first()?->id,
    ];
}

}
