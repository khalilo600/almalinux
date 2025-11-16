from django.core.management.base import BaseCommand, CommandError

class Command(BaseCommand):
    help = 'Greets the specified user by name'

    def add_arguments(self, parser):
        parser.add_argument('name', type=str, help='The name of the user to greet')
        parser.add_argument('--loud', action='store_true', help='Make the greeting loud')

    def handle(self, *args, **options):
        name = options['name']
        greeting = f"Hello, {name}!"

        if options['loud']:
            greeting = greeting.upper() + "!!!"

        self.stdout.write(self.style.SUCCESS(greeting))
