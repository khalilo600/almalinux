// This script demonstrates making HTTP requests using HttpClient.

using System;
using System.Net.Http;
using System.Threading.Tasks;

public class Program
{
    public static async Task Main(string[] args)
    {
        using (HttpClient client = new HttpClient())
        {
            try
            {
                HttpResponseMessage response = await client.GetAsync("https://www.example.com");
                response.EnsureSuccessStatusCode(); // Throws an exception if not 2xx
                string responseBody = await response.Content.ReadAsStringAsync();
                Console.WriteLine("Successfully fetched example.com");
                Console.WriteLine($"Status code: {response.StatusCode}");
                // Console.WriteLine(responseBody); // Uncomment to see the HTML content
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine($"Request Exception: {e.Message}");
            }
        }
    }
}