// This script demonstrates using regular expressions for email validation in C#.

using System;
using System.Text.RegularExpressions;

public class Program
{
    public static bool IsValidEmail(string email)
    {
        string pattern = @"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$";
        return Regex.IsMatch(email, pattern);
    }

    public static void Main(string[] args)
    {
        string email1 = "test@example.com";
        string email2 = "invalid-email";

        Console.WriteLine($"'{email1}' is valid: {IsValidEmail(email1)}");
        Console.WriteLine($"'{email2}' is valid: {IsValidEmail(email2)}");
    }
}