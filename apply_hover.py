import re
file_path = 'src/app/App.tsx'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]', '')
content = content.replace('hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]', '')
content = content.replace('hover:-translate-y-1', '')
content = content.replace('group cursor-default', '')

content = content.replace('shadow-[0_8px_32px_rgba(0,0,0,0.12)]', 'shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:-translate-y-1 transition-all duration-500 cursor-pointer group')

def clean_class(match):
    classes = match.group(1).split()
    seen = set()
    cleaned = []
    for c in classes:
        if c not in seen:
            seen.add(c)
            cleaned.append(c)
    return 'className="' + ' '.join(cleaned) + '"'

content = re.sub(r'className="([^"]+)"', clean_class, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
print('Cleaned and fixed duplicate classes.')
