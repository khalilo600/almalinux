// This script demonstrates a simple form of dependency injection.

using System;

public interface IService
{
    void Serve();
}

public class ConcreteService : IService
{
    public void Serve()
    {
        Console.WriteLine("ConcreteService is serving.");
    }
}

public class Client
{
    private IService _service;

    public Client(IService service)
    {
        _service = service;
    }

    public void DoSomething()
    {
        _service.Serve();
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        // Manual dependency injection
        IService service = new ConcreteService();
        Client client = new Client(service);
        client.DoSomething();
    }
}