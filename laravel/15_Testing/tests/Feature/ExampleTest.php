<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;

class ExampleTest extends TestCase
{
    use RefreshDatabase; // Resets the database for each test

    /**
     * A basic feature test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('Laravel'); // Assuming 'Laravel' is on the welcome page
    }

    public function test_a_new_user_can_register(): void
    {
        $response = $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertRedirect('/dashboard'); // Assuming successful registration redirects to dashboard
        $this->assertDatabaseHas('users', ['email' => 'test@example.com']);
        $this->assertAuthenticated(); // Assert that a user is authenticated
    }

    public function test_authenticated_user_can_access_dashboard(): void
    {
        $user = User::factory()->create(); // Create a user using a factory

        $response = $this->actingAs($user)->get('/dashboard'); // Act as the created user

        $response->assertStatus(200);
        $response->assertSee('Welcome to your Dashboard!');
    }
}
