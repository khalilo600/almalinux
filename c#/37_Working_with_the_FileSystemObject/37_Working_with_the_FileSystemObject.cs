// This script demonstrates working with files and directories using System.IO.

using System;
using System.IO;

public class Program
{
    public static void Main(string[] args)
    {
        string folderPath = "MyFolder";
        string filePath = Path.Combine(folderPath, "MyFile.txt");

        // Create a directory
        if (!Directory.Exists(folderPath))
        {
            Directory.CreateDirectory(folderPath);
            Console.WriteLine($"Created '{folderPath}'");
        }

        // Create a file
        File.WriteAllText(filePath, "Hello from C# FileSystem!");
        Console.WriteLine($"Created '{filePath}'");

        // List files in the directory
        string[] files = Directory.GetFiles(folderPath);
        Console.WriteLine($"Files in '{folderPath}':");
        foreach (string file in files)
        {
            Console.WriteLine($"- {Path.GetFileName(file)}");
        }
    }
}