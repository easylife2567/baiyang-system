import re

def process_html():
    file_path = '/Users/easylife/Project/白杨舆情系统/NPOL/pages/2classify_search/media_classify.html'
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove the <font style="vertical-align: inherit;"> wrappers
    content = re.sub(r'<font style="vertical-align: inherit;">\s*<font style="vertical-align: inherit;">(.*?)</font>\s*</font>', r'\1', content, flags=re.DOTALL)
    content = re.sub(r'<font style="vertical-align: inherit;">(.*?)</font>', r'\1', content, flags=re.DOTALL)
    content = content.replace('<!-- <span class="fas fa-caret-up ms-2 ms-xxl-3 fs--1 text-success"></span> Font Awesome fontawesome.com -->', '')

    # Clean up SVGs for caret
    svg_caret_up = r'<svg class="svg-inline--fa fa-caret-up[^>]*>.*?</svg>'
    content = re.sub(svg_caret_up, '<span class="fas fa-caret-up ms-2 ms-xxl-3 fs--1 text-success"></span>', content, flags=re.DOTALL)

    svg_caret_down = r'<svg class="svg-inline--fa fa-caret-down[^>]*>.*?</svg>'
    content = re.sub(svg_caret_down, '<span class="fas fa-caret-down me-1 text-warning"></span>', content, flags=re.DOTALL)

    # Clean up SVGs for circle
    svg_circle_primary = r'<svg class="svg-inline--fa fa-circle[^>]*text-primary[^>]*>.*?</svg><!-- <span class="fas fa-circle fs--1 me-3 text-primary"></span> Font Awesome fontawesome.com -->'
    content = re.sub(svg_circle_primary, '<span class="fas fa-circle fs--2 me-2 text-primary"></span>', content, flags=re.DOTALL)

    svg_circle_danger = r'<svg class="svg-inline--fa fa-circle[^>]*text-danger[^>]*>.*?</svg><!-- <span class="fas fa-circle fs--1 me-3 text-primary"></span> Font Awesome fontawesome.com -->'
    content = re.sub(svg_circle_danger, '<span class="fas fa-circle fs--2 me-2 text-danger"></span>', content, flags=re.DOTALL)

    svg_circle_info = r'<svg class="svg-inline--fa fa-circle[^>]*text-info[^>]*>.*?</svg><!-- <span class="fas fa-circle fs--1 me-3 text-primary"></span> Font Awesome fontawesome.com -->'
    content = re.sub(svg_circle_info, '<span class="fas fa-circle fs--2 me-2 text-info"></span>', content, flags=re.DOTALL)

    svg_chevron_right = r'<svg class="svg-inline--fa fa-chevron-right[^>]*>.*?</svg><!-- <span class="fas fa-chevron-right ms-1 fs--2"></span> Font Awesome fontawesome.com -->'
    content = re.sub(svg_chevron_right, '<span class="fas fa-chevron-right ms-1 fs--2"></span>', content, flags=re.DOTALL)

    # Add shadow-sm border-0 to cards
    content = content.replace('<div class="card h-md-100">', '<div class="card h-md-100 shadow-sm border-0">')
    content = content.replace('<div class="card-header pb-0">', '<div class="card-header pb-0 bg-light">')

    # Update header h5
    content = re.sub(r'<h5 class="mb-0 d-flex align-items-center" style="font-weight:bold">(.*?)</h5>', r'<h6 class="mb-0 d-flex align-items-center text-700">\1</h6>', content)

    # Update spans inside the stats
    content = re.sub(r'<span class="fs-sm-1 font-sans-serif ms-2 text-700">\s*(.*?)\s*</span>', r'<span class="fs-sm-1 font-sans-serif ms-2 text-700 fw-bold">\1</span>', content)

    # Update "查看详情" button
    content = content.replace('<div class="card-footer bg-light p-0">', '<div class="card-footer bg-light p-0 text-center">')

    # Update nav date card
    content = content.replace('<div class="card mb-3">', '<div class="card mb-3 shadow-sm border-0">')
    content = content.replace('<div class="card bg-100 shadow-none border">', '<div class="card bg-100 shadow-none border-0">')
    content = content.replace('<h4 class="text-primary fw-bold mb-0 ms-3 mt-3 ms-lg-0 mt-md-0">媒体分类\n\n                    </h4>', '<h4 class="text-primary fw-bold mb-0 ms-3 mt-3 ms-lg-0 mt-md-0">媒体分类</h4>')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

process_html()