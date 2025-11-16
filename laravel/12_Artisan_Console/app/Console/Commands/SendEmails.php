<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class SendEmails extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'email:send {user} {--queue}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send a marketing email to a user';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $user = $this->argument('user');
        $queue = $this->option('queue');

        $this->info("Attempting to send email to: {$user}");

        if ($queue) {
            $this->comment("Email for {$user} has been queued.");
            // In a real application, you would dispatch a job to the queue here.
            // e.g., Mail::to($user)->queue(new MarketingEmail());
        } else {
            $this->info("Sending email to {$user} directly...");
            // In a real application, you would send the email directly here.
            // e.g., Mail::to($user)->send(new MarketingEmail());
        }

        $this->comment('Email process initiated successfully!');
        return Command::SUCCESS;
    }
}
