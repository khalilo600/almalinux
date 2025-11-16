<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'title' => fake()->randomElement(['Mathematics', 'Science', 'English', 'History']),
        'code' => strtoupper(fake()->bothify('CSE###')),
        'description' => fake()->sentence(),
        'credit_hours' => fake()->numberBetween(2, 5),
        'teacher_id' => \App\Models\Teacher::inRandomOrder()->first()?->id ?? \App\Models\Teacher::factory(),
    ];
}

}
