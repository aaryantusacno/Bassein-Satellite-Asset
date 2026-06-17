import json

try:
    with open(r'C:\Users\dell\.gemini\antigravity-ide\brain\19538d3b-6b41-4a5c-ad79-3c9a5ce0bedb\.system_generated\logs\transcript.jsonl', encoding='utf-8') as f:
        lines = f.readlines()
        data = json.loads(lines[64])
        content = data.get('content', '')
        
        # Extract lines between 587 and 607 roughly
        lines = content.split('\r\n')
        for i, line in enumerate(lines):
            if 'Upload Internal Orders' in line:
                for j in range(max(0, i - 15), min(len(lines), i + 25)):
                    print(lines[j])
except Exception as e:
    print("Error:", e)
