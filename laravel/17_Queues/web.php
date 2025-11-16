<?php

use Illuminate\Support\Facades\Route;
use App\Jobs\ProcessPodcast;
use App\Models\Podcast;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return view('welcome');
});

Route::get('/dispatch-podcast-job', function () {
    // Create a dummy podcast for the job
    $podcast = Podcast::firstOrCreate([
        'title' => 'My Awesome Podcast',
        'description' => 'A podcast about Laravel queues.'
    ]);

    // Dispatch the job to the queue
    ProcessPodcast::dispatch($podcast);

    return "Podcast processing job dispatched! Check your logs/queue worker output.";
});

Route::get('/dispatch-podcast-job-delayed', function () {
    $podcast = Podcast::firstOrCreate([
        'title' => 'Delayed Podcast',
        'description' => 'This podcast will be processed later.'
    ]);

    // Dispatch the job with a delay
    ProcessPodcast::dispatch($podcast)->delay(now()->addMinutes(1));

    return "Delayed podcast processing job dispatched! It will run in 1 minute.";
});
