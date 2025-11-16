<?php

namespace App\Services;

use App\Contracts\PaymentGateway;

class StripePaymentGateway implements PaymentGateway
{
    public function charge(float $amount): string
    {
        return "Charging {$amount} using Stripe.";
    }
}
