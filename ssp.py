import requests
import json

API_URL = "https://www.buddy4study.com/api/scholarships"

headers = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json",
    "Referer": "https://www.buddy4study.com/scholarships"
}

def scrape_buddy4study():

    scholarships = []
    page = 1

    while True:

        params = {
            "page": page,
            "limit": 50,
            "status": "ongoing"
        }

        print("Scraping page:", page)

        response = requests.get(API_URL, headers=headers, params=params)

        if response.status_code != 200:
            print("Request blocked or failed:", response.status_code)
            break

        try:
            data = response.json()
        except:
            print("Response is not JSON. Stopping.")
            break

        items = data.get("data", [])

        if not items:
            break

        for item in items:

            scholarships.append({
                "scholarship_name": item.get("title"),
                "deadline": item.get("deadline"),
                "link": "https://www.buddy4study.com/scholarship/" + item.get("slug", "")
            })

        page += 1

    return scholarships


def main():

    data = scrape_buddy4study()

    with open("buddy4study_ongoing_scholarships.json", "w") as f:
        json.dump(data, f, indent=2)

    print("\nTotal scholarships:", len(data))


if __name__ == "__main__":
    main()