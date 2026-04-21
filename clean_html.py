import re

with open('/Users/easylife/Project/白杨舆情系统/NPOL/pages/2classify_search/media_classify.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the <font style="vertical-align: inherit;"> wrappers
content = re.sub(r'<font style="vertical-align: inherit;">\s*<font style="vertical-align: inherit;">(.*?)<\/font>\s*<\/font>', r'\1', content, flags=re.DOTALL)
content = re.sub(r'<font style="vertical-align: inherit;">(.*?)<\/font>', r'\1', content, flags=re.DOTALL)

# Add shadow-sm border-0 to cards
content = content.replace('<div class="card h-md-100">', '<div class="card h-md-100 shadow-sm border-0">')
content = content.replace('<div class="card-header pb-0">', '<div class="card-header pb-0 bg-light">')

# Update header h5
content = re.sub(r'<h5 class="mb-0 d-flex align-items-center" style="font-weight:bold">(.*?)</h5>', r'<h6 clasimport re

with open('/Users/easylife/Project/>