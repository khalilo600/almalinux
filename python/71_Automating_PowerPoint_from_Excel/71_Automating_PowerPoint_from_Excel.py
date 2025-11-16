# This script demonstrates creating a simple PowerPoint presentation with python-pptx.
# You may need to install it first: pip install python-pptx

try:
    from pptx import Presentation

    prs = Presentation()
    title_slide_layout = prs.slide_layouts[0]
    slide = prs.slides.add_slide(title_slide_layout)
    title = slide.shapes.title
    subtitle = slide.placeholders[1]

    title.text = "Hello, World!"
    subtitle.text = "from python-pptx"

    prs.save("test.pptx")
    print("Presentation 'test.pptx' created.")
except ImportError:
    print("The 'python-pptx' library is not installed. Please install it using 'pip install python-pptx'")
