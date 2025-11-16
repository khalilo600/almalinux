<?php

namespace App\Http\Controllers;

use App\Contracts\PaymentGateway;

class PaymentController extends Controller
{
    protected $paymentGateway;

    public function __construct(PaymentGateway $paymentGateway)
    {
        $this->paymentGateway = $paymentGateway;
    }

    public function processPayment()
    {
        $result = $this->paymentGateway->charge(100.00);
        return $result;
    }
}
