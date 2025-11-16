from django.test import TestCase
from myapp.models import Product

class ProductModelTest(TestCase):
    @classmethod
    def setUpTestData(cls):
        Product.objects.create(name='Test Product', description='A description', price=10.99)

    def test_product_creation(self):
        product = Product.objects.get(id=1)
        self.assertEqual(product.name, 'Test Product')
        self.assertEqual(product.price, 10.99)

    def test_product_str_representation(self):
        product = Product.objects.get(name='Test Product')
        self.assertEqual(str(product), 'Test Product')

    def test_product_price_is_positive(self):
        product = Product.objects.get(name='Test Product')
        self.assertTrue(product.price > 0)
