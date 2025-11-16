// This script provides an introduction to regular expressions in C#.

using System;
using System.Text.RegularExpressions;

public class Program
{
    public static void Main(string[] args)
    {
        string text = "The rain in Spain";
        string pattern = "rain";

        // Check for a match
        if (Regex.IsMatch(text, pattern))
        {
            Console.WriteLine("Match found!");
        }
        else
        {
            Console.WriteLine("No match.");
        }

        // Find all matches
        MatchCollection matches = Regex.Matches(text, "in");
        Console.WriteLine($"Matches found: {matches.Count}");
        foreach (Match match in matches)
        {
            Console.WriteLine($"- {match.Value} at index {match.Index}");
        }
    }
}