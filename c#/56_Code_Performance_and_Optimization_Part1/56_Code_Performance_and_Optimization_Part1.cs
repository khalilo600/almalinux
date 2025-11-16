// This script demonstrates measuring code execution time using Stopwatch.

using System;
using System.Diagnostics;

public class Program
{
    public static void Main(string[] args)
    {
        Stopwatch stopwatch = new Stopwatch();
        stopwatch.Start();

        // Some time-consuming operation
        long total = 0;
        for (int i = 0; i < 100000000; i++)
        {
            total += i;
        }

        stopwatch.Stop();

        Console.WriteLine($"Sum: {total}");
        Console.WriteLine($"Time taken: {stopwatch.ElapsedMilliseconds} ms");
    }
}