from django.core.management.base import BaseCommand
from myapp.models import Product # Assuming a Product model from previous lessons

class Command(BaseCommand):
    help = 'Creates a specified number of dummy products'

    def add_arguments(self, parser):
        parser.add_argument('count', type=int, help='The number of dummy products to create')

    def handle(self, *args, **options):
        count = options['count']
        for i in range(count):
            Product.objects.create(name=f"Dummy Product {i+1}", description="A test product", price=10.00)
        self.stdout.write(self.style.SUCCESS(f'Successfully created {count} dummy products.'))
