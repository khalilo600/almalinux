// This script demonstrates data validation using attributes in C#.

using System;
using System.ComponentModel.DataAnnotations;
using System.Collections.Generic;

public class Product
{
    [Required(ErrorMessage = "Product Name is required.")]
    [StringLength(50, MinimumLength = 3, ErrorMessage = "Name must be between 3 and 50 characters.")]
    public string Name { get; set; }

    [Range(0.01, 10000.00, ErrorMessage = "Price must be between 0.01 and 10000.00.")]
    public decimal Price { get; set; }
}

public class Program
{
    public static void Main(string[] args)
    {
        Product validProduct = new Product { Name = "Laptop", Price = 1200.00m };
        ValidateObject(validProduct);

        Product invalidProduct = new Product { Name = "A", Price = -10.00m };
        ValidateObject(invalidProduct);
    }

    public static void ValidateObject(object obj)
    {
        ValidationContext context = new ValidationContext(obj, null, null);
        List<ValidationResult> results = new List<ValidationResult>();

        if (!Validator.TryValidateObject(obj, context, results, true))
        {
            Console.WriteLine($"Validation errors for {obj.GetType().Name}:");
            foreach (var result in results)
            {
                Console.WriteLine($"- {result.ErrorMessage}");
            }
        }
        else
        {
            Console.WriteLine($"{obj.GetType().Name} is valid.");
        }
    }
}