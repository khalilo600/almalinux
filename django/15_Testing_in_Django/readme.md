# 15 Testing in Django

Testing is a crucial part of developing robust and reliable Django applications. Django provides a powerful testing framework built on Python's `unittest` module, making it easy to write various types of tests.

## 1. Why Test?

*   **Catch Bugs Early:** Identify issues before they reach production.
*   **Ensure Correctness:** Verify that your code behaves as expected.
*   **Prevent Regressions:** Ensure new changes don't break existing functionality.
*   **Improve Code Quality:** Writing tests often leads to better-designed, more modular code.
*   **Documentation:** Tests can serve as executable documentation for your code.

## 2. Running Tests

Django's test runner is invoked via the `manage.py test` command.

```bash
# Run all tests in the project
python manage.py test

# Run tests for a specific app
python manage.py test myapp

# Run a specific test case
python manage.py test myapp.tests.test_models.ProductModelTest

# Run a specific test method
python manage.py test myapp.tests.test_models.ProductModelTest.test_product_creation
```

## 3. Types of Tests in Django

### a. Unit Tests

Focus on testing individual components (models, views, forms, etc.) in isolation.

### b. Integration Tests

Test how different components interact with each other.

### c. Functional/Acceptance Tests

Test the application from a user's perspective, often simulating browser interactions.

## 4. Writing Tests for Models

Django provides `django.test.TestCase` (which extends `unittest.TestCase`) for writing tests. When you run tests, Django automatically creates a separate test database, runs the tests, and then destroys the database.

```python
# myapp/tests/test_models.py

from django.test import TestCase
from myapp.models import Product # Assuming Product model

class ProductModelTest(TestCase):
    @classmethod
    def setUpTestData(cls):
        # Set up non-modified objects used by all test methods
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
```

## 5. Writing Tests for Views

Use Django's `Client` to simulate HTTP requests and check the responses.

```python
# myapp/tests/test_views.py

from django.test import TestCase, Client
from django.urls import reverse
from myapp.models import Product

class ProductViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.product = Product.objects.create(name='View Test Product', description='Desc', price=20.00)

    def test_product_list_view(self):
        response = self.client.get(reverse('product_list')) # Assuming 'product_list' is a named URL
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
```

## 6. Writing Tests for Forms

You can test forms directly without involving views.

```python
# myapp/tests/test_forms.py

from django.test import TestCase
from myapp.forms import ProductForm # Assuming ProductForm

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
```

## 7. Best Practices

*   **Test Small, Test Fast:** Keep tests focused and quick to run.
*   **Use `setUp` and `setUpTestData`:** For setting up test data efficiently.
*   **Don't rely on `print()`:** Use `self.assertEqual()`, `self.assertTrue()`, `self.assertContains()`, etc.
*   **Test Edge Cases:** Test invalid input, empty lists, boundary conditions.
*   **Use `reverse()`:** To avoid hardcoding URLs in tests.
