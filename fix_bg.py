import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\components\features\ScheduleGrid.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("bg-black/40", "bg-white/60 dark:bg-black/40")

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced bg-black/40")
