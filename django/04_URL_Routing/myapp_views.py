from django.http import HttpResponse
from django.urls import reverse

def index(request):
    return HttpResponse("This is the index page.")

def detail(request, article_id):
    return HttpResponse(f"You're looking at article {article_id}.")

def year_archive(request, year):
    return HttpResponse(f"Articles from year {year}.")

def month_archive(request, year, month):
    return HttpResponse(f"Articles from {month}/{year}.")

def article_detail_slug(request, year, month, slug):
    return HttpResponse(f"Article: {slug} from {month}/{year}.")

def hello_world(request):
    return HttpResponse("Hello, named URL!")
