from django.test import TestCase
from myapp.forms import ProductForm

class ProductFormTest(TestCase):
    def test_product_form_valid_data(self):
        form = ProductForm(data={
            'name': 'Form Test Product',
            'description': 'Form Description',
            'price': 5.00
        })
        self.assertTrue(form.is_valid())

    def test_product_form_invalid_data(self):
        form = ProductForm(data={
            'name': '', # Missing name
            'description': 'Form Description',
            'price': 5.00
        })
        self.assertFalse(form.is_valid())
        self.assertIn('name', form.errors)
