# 17 Queues

Laravel queues provide a unified API across a variety of different queue backends, such as Amazon SQS, Redis, or even a relational database. Queues allow you to defer the processing of a time-consuming task, such as sending an email or processing an uploaded image, until a later time. Deferring these tasks drastically speeds up web requests to your application.

## 1. Configuration

Queue configuration is stored in `config/queue.php`. This file allows you to configure various queue connections, including `sync` (default, runs jobs immediately), `database`, `redis`, `sqs`, etc.

### `.env`

```dotenv
QUEUE_CONNECTION=database # Or redis, sqs, etc.
```

## 2. Database Queue

If you're using the `database` queue driver, you need to create a migration for the jobs table:

```bash
php artisan queue:table
php artisan migrate
```

## 3. Creating Jobs

A "job" is a class that encapsulates the logic for a task that you want to defer.

```bash
php artisan make:job ProcessPodcast
```

This creates `app/Jobs/ProcessPodcast.php`:

```php
<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Podcast; // Assuming a Podcast model

class ProcessPodcast implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $podcast;

    /**
     * Create a new job instance.
     */
    public function __construct(Podcast $podcast)
    {
        $this->podcast = $podcast;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // Logic to process the podcast (e.g., transcode audio, generate waveform)
        // This method will be executed when the job is processed by a queue worker.
        info("Processing podcast: {$this->podcast->title}");
        // Simulate a time-consuming task
        sleep(5);
        info("Finished processing podcast: {$this->podcast->title}");
    }
}
```

*   `ShouldQueue` interface: Indicates that the job should be pushed to the queue.
*   `__construct()`: Used to pass any necessary data (e.g., model instances) to the job.
*   `handle()`: Contains the actual logic that will be executed when the job is processed.

## 4. Dispatching Jobs

You can dispatch jobs from anywhere in your application (controllers, models, events, etc.).

```php
use App\Jobs\ProcessPodcast;
use App\Models\Podcast;

// Assuming you have a Podcast model instance
$podcast = Podcast::find(1);

// Dispatch the job
ProcessPodcast::dispatch($podcast);

// Dispatch with a delay
ProcessPodcast::dispatch($podcast)->delay(now()->addMinutes(10));

// Dispatch to a specific queue
ProcessPodcast::dispatch($podcast)->onQueue('processing');
```

## 5. Running the Queue Worker

To actually process the jobs that have been pushed to the queue, you need to run a queue worker.

```bash
php artisan queue:work
```

This command will run the worker in the foreground. For production, you should use a process monitor like Supervisor to keep your `queue:work` process running continuously and restart it if it fails.

## 6. Interacting with Queues

*   `php artisan queue:listen`: Listens for new jobs on the queue and processes them. (Less efficient than `queue:work` for production).
*   `php artisan queue:restart`: Restarts all queue workers. Useful after deploying new code.
*   `php artisan queue:failed`: Lists all failed jobs.
*   `php artisan queue:retry {id}`: Retries a specific failed job.

## 7. Important Considerations

*   **Idempotency:** Design your jobs to be idempotent, meaning they can be run multiple times without causing unintended side effects.
*   **Error Handling:** Jobs can fail. Implement proper error handling within your `handle()` method and configure retries.
*   **Monitoring:** Monitor your queue workers to ensure they are running and processing jobs correctly.
*   **Database Transactions:** If your job interacts with the database, be aware of how it interacts with database transactions.
