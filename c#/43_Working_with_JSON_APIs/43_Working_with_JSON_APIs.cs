// This script demonstrates working with JSON APIs using System.Text.Json.

using System;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;

public class Todo
{
    public int UserId { get; set; }
    public int Id { get; set; }
    public string Title { get; set; }
    public bool Completed { get; set; }
}

public class Program
{
    public static async Task Main(string[] args)
    {
        using (HttpClient client = new HttpClient())
        {
            try
            {
                string responseBody = await client.GetStringAsync("https://jsonplaceholder.typicode.com/todos/1");
                Todo todo = JsonSerializer.Deserialize<Todo>(responseBody);

                Console.WriteLine($"Todo Title: {todo.Title}");
                Console.WriteLine($"Completed: {todo.Completed}");
            }
            catch (HttpRequestException e)
            {
                Console.WriteLine($"Request Exception: {e.Message}");
            }
            catch (JsonException e)
            {
                Console.WriteLine($"JSON Exception: {e.Message}");
            }
        }
    }
}