// This script demonstrates data validation in C#.

using System;

public class User
{
    private string _name;
    public string Name
    {
        get { return _name; }
        set
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                throw new ArgumentException("Name cannot be empty.");
            }
            _name = value;
        }
    }

    private int _age;
    public int Age
    {
        get { return _age; }
        set
        {
            if (value < 0)
            {
                throw new ArgumentOutOfRangeException("Age cannot be negative.");
            }
            _age = value;
        }
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        try
        {
            User user = new User();
            user.Name = "Alice";
            user.Age = 30;
            Console.WriteLine($"User created: {user.Name}, {user.Age}");

            // This will throw an exception
            // user.Age = -5;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error: {ex.Message}");
        }
    }
}