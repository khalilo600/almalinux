# 18 Events and Listeners

Laravel's events provide a simple observer implementation, allowing you to subscribe and listen for various events that occur in your application. Events are a great way to decouple various aspects of your application, as a single event can have multiple listeners that do not depend on each other.

## 1. How Events Work

*   **Events:** Represent something that has happened in your application (e.g., `UserRegistered`, `OrderShipped`).
*   **Listeners:** React to events. When an event is dispatched, all registered listeners for that event are executed.

## 2. Creating Events and Listeners

### a. Creating an Event

```bash
php artisan make:event PodcastProcessed
```

This creates `app/Events/PodcastProcessed.php`:

```php
<?php

namespace App\Events;

use App\Models\Podcast; // Assuming a Podcast model
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PodcastProcessed
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $podcast;

    /**
     * Create a new event instance.
     */
    public function __construct(Podcast $podcast)
    {
        $this->podcast = $podcast;
    }
}
```

### b. Creating a Listener

```bash
php artisan make:listener SendPodcastNotification --event=PodcastProcessed
```

This creates `app/Listeners/SendPodcastNotification.php`:

```php
<?php

namespace App\Listeners;

use App\Events\PodcastProcessed;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class SendPodcastNotification
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(PodcastProcessed $event): void
    {
        // Access the podcast via $event->podcast
        info("Listener: Sending notification for podcast: {$event->podcast->title}");
        // Logic to send email, push notification, etc.
    }
}
```

*   `ShouldQueue`: If a listener implements this interface, it will be processed asynchronously by the queue system.

## 3. Registering Events and Listeners

Events and their listeners are registered in the `app/Providers/EventServiceProvider.php` file.

```php
// app/Providers/EventServiceProvider.php

namespace App\Providers;

use App\Events\PodcastProcessed;
use App\Listeners\SendPodcastNotification;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Event;

class EventServiceProvider extends ServiceProvider
{
    /**
     * The event to listener mappings for the application.
     *
     * @var array<class-string, array<int, class-string>>
     */
    protected $listen = [
        PodcastProcessed::class => [
            SendPodcastNotification::class,
        ],
    ];

    /**
     * Register any events for your application.
     */
    public function boot(): void
    {
        //
    }

    /**
     * Determine if events and listeners should be automatically discovered.
     */
    public function shouldDiscoverEvents(): bool
    {
        return false; // Set to true to enable automatic discovery
    }
}
```

## 4. Dispatching Events

You can dispatch events using the `event()` helper function or the `Event` facade.

```php
use App\Events\PodcastProcessed;
use App\Models\Podcast;

// Assuming you have a Podcast model instance
$podcast = Podcast::find(1);

// Dispatch the event
event(new PodcastProcessed($podcast));

// Or using the facade
// Event::dispatch(new PodcastProcessed($podcast));
```

## 5. Queued Event Listeners

If a listener implements the `ShouldQueue` interface, Laravel will automatically push the event to the queue for asynchronous processing. This is useful for listeners that perform time-consuming tasks.

## 6. Event Subscribers

Event subscribers are classes that can subscribe to multiple events from within the class itself. Subscribers should define a `subscribe` method, which will receive an event dispatcher instance.

```php
// app/Listeners/UserEventSubscriber.php

namespace App\Listeners;

use Illuminate\Auth\Events\Login;
use Illuminate\Auth\Events\Logout;
use Illuminate\Events\Dispatcher;

class UserEventSubscriber
{
    /**
     * Handle user login events.
     */
    public function handleUserLogin(Login $event): void
    {
        info('User logged in: ' . $event->user->email);
    }

    /**
     * Handle user logout events.
     */
    public function handleUserLogout(Logout $event): void
    {
        info('User logged out: ' . $event->user->email);
    }

    /**
     * Register the listeners for the subscriber.
     */
    public function subscribe(Dispatcher $events): void
    {
        $events->listen(
            Login::class,
            [UserEventSubscriber::class, 'handleUserLogin']
        );

        $events->listen(
            Logout::class,
            [UserEventSubscriber::class, 'handleUserLogout']
        );
    }
}
```

Register the subscriber in `EventServiceProvider`:

```php
// app/Providers/EventServiceProvider.php

protected $subscribe = [
    \App\Listeners\UserEventSubscriber::class,
];
```
