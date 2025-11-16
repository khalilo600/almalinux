<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
   public function run(): void
{
    $this->call(RolePermissionSeeder::class);

    // Create Teachers & Classes
    \App\Models\Teacher::factory(10)->create();

    \App\Models\Classes::factory(5)
        ->has(\App\Models\Student::factory()->count(10), 'students')
        ->has(\App\Models\Course::factory()->count(4), 'courses')
        ->create();

    // The factories below will now correctly find related models.

    // Enrollments
    \App\Models\Enrollment::factory(100)->create();

    // Exams & Grades
    \App\Models\Exam::factory(30)->create();
    \App\Models\Grade::factory(200)->create();

    // Attendance Records
    \App\Models\Attendance::factory(300)->create();
}

}
