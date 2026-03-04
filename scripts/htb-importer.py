#!/usr/bin/python

import requests
import os
import datetime
import json
import hashlib
import time

LOADED_KEY = ""

def ensure_token_loaded():
    return os.getenv("HTBKEY") != None


def default_to(v: Any | None, default_to: Any):
    return default_to if v == None else v


def request_machines(per_page: int | None, at_page: int | None) -> Any | None:
    headers={'Accept': 'application/json','Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1'}
    response = requests.get(f"https://labs.hackthebox.com/api/v5/machines?page={default_to(at_page, 1)}&per_page={default_to(per_page, 15)}&showCompleted=complete", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.json()


def request_challenges(per_page: int | None, at_page: int | None) -> Any | None:
    headers={'Accept': 'application/json','Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1'}
    response = requests.get(f"https://labs.hackthebox.com/api/v4/challenges?page={default_to(at_page, 1)}&per_page={default_to(per_page, 15)}&status=complete", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.json()


def request_machine_info(machine_id) -> Any | None:
    headers={'Accept': 'application/json','Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1'}
    response = requests.get(f"https://labs.hackthebox.com/api/v4/machine/profile/{machine_id}", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.json()


def request_challenge_info(challenge_id) -> Any | None:
    headers={'Accept': 'application/json','Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1'}
    response = requests.get(f"https://labs.hackthebox.com/api/v4/challenge/info/{challenge_id}", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.json()


def download_machine_completion_image(machine_id):
    headers={'Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1', "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"}
    response = requests.get(f"https://labs.hackthebox.com/achievement/machine/preview/579526/{machine_id}.png", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.content


def download_challenge_completion_image(challenge_id):
    headers={'Authorization': f"Bearer {LOADED_KEY}", 'User-Agent': 'Importer/0.1', "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"}
    response = requests.get(f"https://labs.hackthebox.com/achievement/challenge/preview/579526/{challenge_id}.png", headers=headers)
    if (response.status_code != 200):
        print(f"[ERR: {response.status_code}] Reason: \n{response.text}")
        return None
    return response.content


def to_site_machine_entity(item):
    input_string = f"{item['id']}{item['name']}"
    predictive_id = hashlib.sha256(input_string.encode('utf-8')).hexdigest()

    img_path = f"../public/completed/{predictive_id}.png"
    json_path = f"../public/data/machines/{predictive_id}.machine.json"

    print(f"[INFO] Downloading machine {item['id']} - {predictive_id}")

    if not os.path.exists(img_path):
        image = download_machine_completion_image(item['id'])
        if image is not None:
            with open(img_path, "wb") as ostream:
                ostream.write(image)
    
    details = None
    if not os.path.exists(json_path):
        time.sleep(1)
        detailed_info = request_machine_info(item["id"])
        if detailed_info is not None:
            details = detailed_info["info"]
            os.makedirs(os.path.dirname(json_path), exist_ok=True)
            with open(json_path, "w") as ostream:
                json.dump(details, ostream, indent=4, sort_keys=True)
    else:
        with open(json_path, "r") as ostream:
            details = json.load(ostream)

    return {
        'id': predictive_id,
        "vendorId": item["id"],
        "vendorName": "HackTheBox",
        "title": item["name"],
        "description": "",
        "protected": item["retiredDate"] is None, # Simplified logic
        "isPendingMigration": True,
        "tags": [item["os"], item["difficultyText"]],
        "tools": [],
        "completedOn": details["machinePwnedDate"]
    }


def to_site_challenge_entity(item):
    input_string = f"{item['id']}{item['name']}"
    predictive_id = hashlib.sha256(input_string.encode('utf-8')).hexdigest()

    img_path = f"../public/completed/{predictive_id}.png"
    json_path = f"../public/data/challenges/{predictive_id}.challenge.json"

    print(f"[INFO] Downloading machine {item['id']} - {predictive_id}")

    if not os.path.exists(img_path):
        image = download_challenge_completion_image(item['id'])
        if image is not None:
            with open(img_path, "wb") as ostream:
                ostream.write(image)
    
    details = None
    if not os.path.exists(json_path):
        time.sleep(1)
        detailed_info = request_challenge_info(item["id"])
        if detailed_info is not None:
            details = detailed_info["challenge"]
            os.makedirs(os.path.dirname(json_path), exist_ok=True)
            with open(json_path, "w") as ostream:
                json.dump(details, ostream, indent=4, sort_keys=True)
    else:
        with open(json_path, "r") as ostream:
            details = json.load(ostream)

    return {
        'id': predictive_id,
        "vendorId": item["id"],
        "vendorName": "HackTheBox",
        "title": item["name"],
        "description": "",
        "protected": item["state"] == "active",
        "isPendingMigration": True,
        "tags": [item["category_name"], item["difficulty"]],
        "tools": []
    }


def main():
    print("[INFO] Starting machines import")
    initial_request = request_machines(1000, 1)
    if initial_request == None:
        print("[ERR] Retrieving machines from API")
        return

    collection = []
    pagination_meta = initial_request["meta"]
    total_pages = pagination_meta["last_page"]
    collection.extend(initial_request["data"])

    if total_pages > 1:
        for x in range(2, total_pages):
            next_response = request_machines(15, x)
            
            if next_response == None:
                print(f"[ERR] Failed to load page {x}")
                continue
            collection.extend(next_response["data"])
    
    print("[SUCCESS] Importing machines complete. Saving to file now.")

    timestamp = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    filename = f"{timestamp}_machines.json"
    with open(filename, "w") as ostream:
        processed_items = [to_site_machine_entity(item) for item in collection]
        sorted_items = sorted(
            processed_items, 
            key=lambda x: x.get('completedOn', ''), 
            reverse=True
        )
        json.dump(sorted_items, ostream, indent=4, sort_keys=True)

    print("[INFO] Starting challenge import")
    initial_request = request_challenges(100, 1)
    if initial_request == None:
        print("[ERR] Retrieving machines from API")
        return

    collection = []
    pagination_meta = initial_request["meta"]
    total_pages = pagination_meta["last_page"]
    collection.extend(initial_request["data"])

    if total_pages > 1:
        for x in range(2, total_pages):
            next_response = request_challenges(15, x)
            
            if next_response == None:
                print(f"[ERR] Failed to load page {x}")
                continue
            collection.extend(next_response["data"])
    
    print("[SUCCESS] Importing challenges complete. Saving to file now.")

    timestamp = datetime.datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    filename = f"{timestamp}_challenges.json"
    with open(filename, "w") as ostream:
        json.dump([to_site_challenge_entity(item) for item in collection], ostream, indent=4, sort_keys=True)

    return


if __name__ == "__main__":
    env_loaded = ensure_token_loaded()
    if not env_loaded:
        print("[ENV] HackTheBox API key not found. Make sure the variable is loaded as $HTBKEY.")
    else:
        LOADED_KEY = os.getenv("HTBKEY")
        main()