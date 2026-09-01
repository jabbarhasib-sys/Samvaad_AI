import json
import os

def merge_all_schemes():
    json_files = [
        "final_nsp_schemes.json",
        "buddy4study_ongoing_scholarships.json",
        "buddy4study_scholarships.json",
        "ssp_schemes.json"
    ]
    
    merged_data = []
    seen = set()
    
    for file_name in json_files:
        if os.path.exists(file_name):
            try:
                with open(file_name, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    if isinstance(data, list):
                        for item in data:
                            # Create a unique identifier for dedup
                            item_key = json.dumps(item, sort_keys=True)
                            if item_key not in seen:
                                seen.add(item_key)
                                merged_data.append(item)
                    elif isinstance(data, dict):
                        item_key = json.dumps(data, sort_keys=True)
                        if item_key not in seen:
                            seen.add(item_key)
                            merged_data.append(data)
            except Exception as e:
                print(f"Error reading {file_name}: {e}")
                
    output_filename = "merged_schemes.json"
    with open(output_filename, "w", encoding='utf-8') as f:
        json.dump(merged_data, f, indent=2, ensure_ascii=False)
        
    print(f"Successfully merged {len(merged_data)} schemes into {output_filename}")
    return merged_data

if __name__ == "__main__":
    merge_all_schemes()
