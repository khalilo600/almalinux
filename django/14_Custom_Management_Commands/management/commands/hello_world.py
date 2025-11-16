from django.core.management.base import BaseCommand, CommandError

class Command(BaseCommand):
    help = 'Prints "Hello, World!" to the console'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Hello, World!'))
