from django.test import TestCase, Client
from django.urls import reverse
from myapp.models import Product

class ProductViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.product = Product.objects.create(name='View Test Product', description='Desc', price=20.00)

    def test_product_list_view(self):
        response = self.client.get(reverse('product_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'View Test Product')
        self.assertTemplateUsed(response, 'myapp/product_list.html')

    def test_product_create_view_get(self):
        response = self.client.get(reverse('product_create'))
        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'myapp/product_form.html')

    def test_product_create_view_post(self):
        response = self.client.post(reverse('product_create'), {
            'name': 'New Product',
            'description': 'New Description',
            'price': 15.50
        })
        self.assertEqual(response.status_code, 302) # Redirect on success
        self.assertEqual(Product.objects.count(), 2) # One from setUp, one new
