import requests
import json
import os
import datetime

# Configuration
REGIONS = ["Toshkent", "Samarqand", "Buxoro", "Namangan", "Andijon", "Farg'ona", "Nukus", "Xiva", "Termiz", "Guliston"]
BASE_URL = "https://islomapi.uz/api/monthly"
DATA_DIR = "cached_data"

def fetch_monthly_prayer_times(region, month):
    """Fetches prayer times for a specific region and month."""
    url = f"{BASE_URL}?region={region}&month={month}"
    try:
        response = requests.get(url)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching data for {region}: {e}")
        return None

def save_data(data, filename):
    """Saves data to a JSON file."""
    if not os.path.exists(DATA_DIR):
        os.makedirs(DATA_DIR)
    
    filepath = os.path.join(DATA_DIR, filename)
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
    print(f"Saved: {filepath}")

def main():
    print("Starting Ramadan Data Manager...")
    current_date = datetime.datetime.now()
    current_month = current_date.month
    
    # We also want to fetch for next month if it's Ramadan time (Feb/March 2026)
    months_to_fetch = [current_month]
    if current_month == 2:
        months_to_fetch.append(3)
    
    for month in months_to_fetch:
        print(f"Processing month: {month}")
        for region in REGIONS:
            print(f"Fetching data for {region}...")
            data = fetch_monthly_prayer_times(region, month)
            if data:
                filename = f"prayer_times_{region}_{month}.json"
                save_data(data, filename)

    print("Data management task completed.")

if __name__ == "__main__":
    main()
