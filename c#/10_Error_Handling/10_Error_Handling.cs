// This script demonstrates error handling in C# using try-catch-finally blocks.

using System;

public class Program
{
    public static void Main(string[] args)
    {
        try
        {
            // This code might throw an exception
            int result = 10 / int.Parse("0"); // Will throw DivideByZeroException
            Console.WriteLine(result);
        }
        catch (DivideByZeroException ex)
        {
            // This code will run if a DivideByZeroException occurs
            Console.WriteLine($"Error: {ex.Message}");
        }
        catch (FormatException ex)
        {
            // This code will run if a FormatException occurs
            Console.WriteLine($"Error: Invalid number format - {ex.Message}");
        }
        finally
        {
            // This code will always run, regardless of whether an exception occurred
            Console.WriteLine("This is the finally block.");
        }
    }
}