<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Podcast;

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
        info("Processing podcast: {$this->podcast->title} (ID: {$this->podcast->id})");
        // Simulate a time-consuming task
        sleep(5);
        info("Finished processing podcast: {$this->podcast->title} (ID: {$this->podcast->id})");
        // You might update the podcast status in the database here
        // $this->podcast->update(['status' => 'processed']);
    }
}
