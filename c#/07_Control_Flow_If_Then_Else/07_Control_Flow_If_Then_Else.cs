// This script demonstrates conditional statements in C#.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        int x = 10;

        // Simple if statement
        if (x > 5)
        {
            Console.WriteLine("x is greater than 5");
        }

        int y = 3;
        // if-else statement
        if (y > 5)
        {
            Console.WriteLine("y is greater than 5");
        }
        else
        {
            Console.WriteLine("y is not greater than 5");
        }

        int z = 5;
        // if-else if-else statement
        if (z > 5)
        {
            Console.WriteLine("z is greater than 5");
        }
        else if (z < 5)
        {
            Console.WriteLine("z is less than 5");
        }
        else
        {
            Console.WriteLine("z is equal to 5");
        }
    }
}