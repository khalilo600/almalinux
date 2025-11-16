# This script demonstrates generating a simple PDF with the 'reportlab' library.
# You may need to install it first: pip install reportlab

try:
    from reportlab.pdfgen import canvas

    c = canvas.Canvas("my_document.pdf")
    c.drawString(100, 750, "This is a test document.")
    c.save()
    print("my_document.pdf created.")
except ImportError:
    print("The 'reportlab' library is not installed. Please install it using 'pip install reportlab'")
