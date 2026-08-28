import os
import re

def replace_in_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    replacements = {
        r'bg-\[\#0a0a0a\]': 'bg-surface-container-lowest',
        r'bg-\[\#111\]': 'bg-surface-container',
        r'bg-\[\#111111\]': 'bg-surface-container',
        r'bg-\[\#1a1a1a\]': 'bg-surface-container-highest',
        r'border-\[\#333\]': 'border-outline-variant',
        r'border-\[\#333333\]': 'border-outline-variant',
        r'border-\[\#444\]': 'border-outline-variant',
        r'border-\[\#555555\]': 'border-outline',
        r'border-\[\#666\]': 'border-outline',
    }
    
    new_content = content
    for pattern, repl in replacements.items():
        new_content = re.sub(pattern, repl, new_content)
        
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts') or file.endswith('.css'):
            replace_in_file(os.path.join(root, file))
