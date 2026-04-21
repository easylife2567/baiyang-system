from bs4 import BeautifulSoup

file_path = '/Users/easylife/Project/白杨舆情系统/NPOL/pages/2classify_search/media_classify.html'

with open(file_path, 'r', encoding='utf-8') as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

# Update top banner
banner_card = soup.find('div', class_='card mb-3 shadow-sm border-0')
if banner_card:
    banner_card['class'] = ['card', 'card-saas', 'mb-3']
    inner_card = banner_card.find('div', class_='card bg-100 shadow-none border-0')
    if inner_card:
        inner_card['class'] = ['card-body', 'p-3']

# Find all grid columns
cols = soup.find_all('div', class_='col-md-6 col-lg-4 col-xxl-3')
for col in cols:
    col['class'] = ['col-12', 'col-md-6', 'col-lg-3']
    
    card = col.find('div', class_='card')
    if from bs4 import BeautifulSoup

file_path = '/Users 