<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Exam>
 */
class ExamFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'name' => fake()->randomElement(['Midterm', 'Final', 'Quiz']),
        'course_id' => \App\Models\Course::inRandomOrder()->first()?->id,
        'exam_date' => fake()->date(),
        'max_marks' => 100,
    ];
}

}
