from django import forms
from .models import Book # Assuming Book model from previous lesson

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100, label="Your Name")
    email = forms.EmailField(label="Your Email")
    message = forms.CharField(widget=forms.Textarea, label="Your Message")
    newsletter = forms.BooleanField(required=False, label="Subscribe to Newsletter")

class BookForm(forms.ModelForm):
    class Meta:
        model = Book
        fields = ['title', 'authors', 'publisher', 'publication_date']
        widgets = {
            'publication_date': forms.DateInput(attrs={'type': 'date'})
        }
