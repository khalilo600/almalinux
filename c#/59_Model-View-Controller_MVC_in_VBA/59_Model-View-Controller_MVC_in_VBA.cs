// This script demonstrates a simple implementation of the MVC pattern.

using System;

public class Model
{
    public string Data { get; set; } = "Initial data";
}

public class View
{
    public void Render(string data)
    {
        Console.WriteLine($"View displaying: {data}");
    }
}

public class Controller
{
    private Model _model;
    private View _view;

    public Controller(Model model, View view)
    {
        _model = model;
        _view = view;
    }

    public void UpdateData(string newData)
    {
        _model.Data = newData;
        _view.Render(_model.Data);
    }
}

public class Program
{
    public static void Main(string[] args)
    {
        Model model = new Model();
        View view = new View();
        Controller controller = new Controller(model, view);

        controller.UpdateData("New data");
    }
}