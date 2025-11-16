// This script demonstrates the 'using' statement in C# for resource management.

using System;
using System.IO;

public class Program
{
    public static void Main(string[] args)
    {
        // The 'using' statement ensures that IDisposable objects are properly disposed of.
        try
        {
            using (StreamWriter writer = new StreamWriter("log.txt"))
            {
                writer.WriteLine("This is a log entry.");
                writer.WriteLine("Another log entry.");
            }
            Console.WriteLine("File 'log.txt' written successfully.");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"An error occurred: {ex.Message}");
        }
    }
}