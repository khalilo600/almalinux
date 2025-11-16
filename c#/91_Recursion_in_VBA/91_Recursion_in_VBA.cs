// This script demonstrates a recursive function to calculate factorial.

using System;

public class Program
{
    public static long Factorial(int n)
    {
        if (n == 0)
        {
            return 1;
        }
        else
        {
            return n * Factorial(n - 1);
        }
    }

    public static void Main(string[] args)
    {
        int number = 5;
        Console.WriteLine($"The factorial of {number} is {Factorial(number)}");
    }
}