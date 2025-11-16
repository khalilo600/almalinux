# 15 Testing

Testing is an integral part of building robust and reliable Laravel applications. Laravel ships with support for testing out of the box, using PHPUnit for unit and feature testing, and providing convenient helper methods for expressive testing of your application.

## 1. Environment

When running tests, Laravel automatically sets the environment to `testing` and configures the database connection to use a separate test database (usually an in-memory SQLite database) to ensure your development database is not affected.

## 2. Running Tests

You can run your tests using the Artisan `test` command:

```bash
php artisan test
```

*   To run tests in a specific directory: `php artisan test tests/Feature`
*   To run a specific test file: `php artisan test tests/Feature/ExampleTest.php`
*   To run a specific test method: `php artisan test tests/Feature/ExampleTest.php --filter test_basic_example`

## 3. Types of Tests

### a. Unit Tests

Unit tests focus on testing a very small, isolated portion of your application. For example, a unit test might test a single method on a model or a helper function. Unit tests do not interact with your database or make HTTP requests.

Unit tests are stored in the `tests/Unit` directory.

```php
// tests/Unit/ExampleTest.php

<?php

namespace Tests\Unit;

use PHPUnit\Framework\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic unit test example.
     */
    public function test_that_true_is_true(): void
    {
        $this->assertTrue(true);
    }
}
```

### b. Feature Tests

Feature tests focus on testing a larger portion of your application, including how multiple objects interact together or how an HTTP request is handled. These tests are typically stored in the `tests/Feature` directory.

Feature tests often involve making HTTP requests to your application and asserting the response.

```php
// tests/Feature/ExampleTest.php

<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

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
    }

    public function test_a_user_can_be_created(): void
    {
        $response = $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertRedirect('/dashboard'); // Assuming successful registration redirects to dashboard
        $this->assertDatabaseHas('users', ['email' => 'test@example.com']);
    }
}
```

## 4. Testing HTTP Responses

Laravel's `TestCase` class provides expressive methods for interacting with your application and asserting HTTP responses:

*   `$this->get('/uri')`, `$this->post('/uri')`, `$this->put('/uri')`, `$this->delete('/uri')`: Make HTTP requests.
*   `$response->assertStatus(200)`: Assert the HTTP status code.
*   `$response->assertSee('text')`: Assert that the response contains specific text.
*   `$response->assertDontSee('text')`: Assert that the response does not contain specific text.
*   `$response->assertJson(['key' => 'value'])`: Assert that the response is JSON and contains specific data.
*   `$response->assertRedirect('/uri')`: Assert that the response is a redirect to a specific URI.
*   `$response->assertSessionHas('key', 'value')`: Assert that the session has specific data.
*   `$this->assertDatabaseHas('table', ['column' => 'value'])`: Assert that a record exists in the database.
*   `$this->assertDatabaseMissing('table', ['column' => 'value'])`: Assert that a record does not exist in the database.

## 5. Mocking

Laravel makes it easy to mock dependencies during testing.

```php
// Mocking a service
$mock = Mockery::mock(StripeGateway::class);
$mock->shouldReceive('charge')->once()->andReturn(true);
$this->app->instance(StripeGateway::class, $mock);

// Mocking a facade
use Illuminate\Support\Facades\Mail;
Mail::fake();
Mail::assertSent(OrderShipped::class);
```

## 6. Database Testing

*   **`RefreshDatabase` Trait:** This trait automatically migrates your test database before each test and rolls back the migrations after each test, ensuring a clean database state for every test.
*   **Factories:** Use model factories to generate large amounts of dummy data for your tests.

    ```php
    // database/factories/UserFactory.php
    use App\Models\User;
    use Illuminate\Database\Eloquent\Factories\Factory;

    class UserFactory extends Factory
    {
        protected $model = User::class;

        public function definition(): array
        {
            return [
                'name' => $this->faker->name(),
                'email' => $this->faker->unique()->safeEmail(),
                'password' => '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
            ];
        }
    }

    // In a test
    User::factory()->create(); // Creates a single user
    User::factory()->count(5)->create(); // Creates 5 users
    ```
