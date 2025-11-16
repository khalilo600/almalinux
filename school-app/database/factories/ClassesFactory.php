<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Teacher;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Classes>
 */
class ClassesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => 'Class ' . $this->faker->randomElement(['A', 'B', 'C']) . '-' . $this->faker->numberBetween(1, 12),
            'teacher_id' => Teacher::inRandomOrder()->first()?->id ?? Teacher::factory(),
        ];
    }
}
