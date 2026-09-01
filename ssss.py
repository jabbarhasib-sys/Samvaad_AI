import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin
import json

BASE_URL = "https://scholarships.gov.in"
URL = "https://scholarships.gov.in/All-Scholarships"


def scrape_clean_schemes():

    response = requests.get(URL, timeout=15)
    soup = BeautifulSoup(response.text, "html.parser")

    schemes = []
    seen = set()

    for link in soup.find_all("a", href=True):

        href = link["href"]
        full_url = urljoin(BASE_URL, href)
        url_lower = full_url.lower()

        # STRICT FILTER
        if (
            "/public/schemeguidelines/" in url_lower
            and url_lower.endswith(".pdf")
            and "faq" not in url_lower
            and "not_available" not in url_lower
            and "_f.pdf" not in url_lower
        ):

            if full_url not in seen:

                schemes.append({
                    "scheme_pdf": full_url
                })

                seen.add(full_url)

    return schemes


def main():

    schemes = scrape_clean_schemes()

    with open("final_nsp_schemes.json", "w") as f:
        json.dump(schemes, f, indent=2)

    print("Total clean scholarship schemes:", len(schemes))
    print("Saved to final_nsp_schemes.json")


if __name__ == "__main__":
    main()