# This script demonstrates web scraping with requests and BeautifulSoup.
# You may need to install them first: pip install requests beautifulsoup4

try:
    import requests
    from bs4 import BeautifulSoup

    url = "http://example.com/"
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')

    print(f"Title of the page: {soup.title.string}")
except ImportError:
    print("The 'requests' or 'beautifulsoup4' library is not installed.")
except Exception as e:
    print(f"An error occurred: {e}")
