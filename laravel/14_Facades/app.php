// config/app.php

'providers' => [
    // ...
    App\Providers\AppServiceProvider::class, // Ensure AppServiceProvider is registered
],

'aliases' => [
    // ...
    'MyService' => App\Facades\MyServiceFacade::class,
],
