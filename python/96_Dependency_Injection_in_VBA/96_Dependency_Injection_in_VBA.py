# This script demonstrates a simple form of dependency injection.

class Service:
    def serve(self):
        print("Service is serving.")

class Client:
    def __init__(self, service):
        self.service = service

    def do_something(self):
        self.service.serve()

service = Service()
client = Client(service)
client.do_something()
