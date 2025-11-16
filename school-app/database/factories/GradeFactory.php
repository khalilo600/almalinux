<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Grade>
 */
class GradeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'student_id' => \App\Models\Student::inRandomOrder()->first()?->id,
        'exam_id' => \App\Models\Exam::inRandomOrder()->first()?->id,
        'marks_obtained' => fake()->numberBetween(0, 100),
        'grade_letter' => fake()->randomElement(['A', 'B', 'C', 'D', 'F']),
        'remarks' => fake()->optional()->sentence(),
    ];
}

}
