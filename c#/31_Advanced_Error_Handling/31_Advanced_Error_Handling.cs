// This script demonstrates creating and throwing custom exceptions in C#.

using System;

public class CustomException : Exception
{
    public CustomException(string message) : base(message) { }
}

public class Program
{
    public static void Main(string[] args)
    {
        try
        {
            throw new CustomException("This is a custom exception.");
        }
        catch (CustomException ex)
        {
            Console.WriteLine($"Caught custom exception: {ex.Message}");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Caught generic exception: {ex.Message}");
        }
    }
}