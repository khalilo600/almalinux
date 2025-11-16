// This script demonstrates automating PowerPoint using COM Interop.

// using PowerPoint = Microsoft.Office.Interop.PowerPoint;

// public class Program
// {
//     public static void Main(string[] args)
//     {
//         PowerPoint.Application pptApp = new PowerPoint.Application();
//         pptApp.Visible = Microsoft.Office.Core.MsoTriState.msoTrue;
//         PowerPoint.Presentation presentation = pptApp.Presentations.Add(Microsoft.Office.Core.MsoTriState.msoFalse);
//         PowerPoint.Slide slide = presentation.Slides.Add(1, PowerPoint.PpSlideLayout.ppLayoutTitle);
//         slide.Shapes.Title.TextFrame.TextRange.Text = "Hello from C#";
//         presentation.SaveAs("C:\\temp\\MyPresentation.pptx");
//         presentation.Close();
//         pptApp.Quit();
//     }
// }
Console.WriteLine("This script demonstrates COM Interop with PowerPoint.");