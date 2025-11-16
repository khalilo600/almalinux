// This script demonstrates automating Microsoft Word using COM Interop.

// using Word = Microsoft.Office.Interop.Word;

// public class Program
// {
//     public static void Main(string[] args)
//     {
//         Word.Application wordApp = new Word.Application();
//         wordApp.Visible = true;
//         Word.Document doc = wordApp.Documents.Add();
//         doc.Content.Text = "This is a document created from C#.";
//         doc.SaveAs2(@"C:\temp\MyWordDoc.docx");
//         doc.Close();
//         wordApp.Quit();
//     }
// }
Console.WriteLine("This script demonstrates COM Interop with Word.");