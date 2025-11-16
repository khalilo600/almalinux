<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Enrollment>
 */
class EnrollmentFactory extends Factory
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
        'course_id' => \App\Models\Course::inRandomOrder()->first()?->id,
        'enrollment_date' => fake()->date(),
        'status' => fake()->randomElement(['active', 'dropped', 'completed']),
    ];
}

}
