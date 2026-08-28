import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\components\features\ScheduleGrid.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern 1
content = re.sub(
    r'className="h-full rounded p-2 flex flex-col justify-between transition-colors cursor-pointer group shadow-sm border"\s*style={{\s*backgroundColor: getSubjectColor\(block\.materia\),\s*borderColor: getSubjectBorderColor\(block\.materia\)\s*}}',
    r'className={`h-full rounded p-2 flex flex-col justify-between transition-colors cursor-pointer group shadow-sm border ${getSubjectColors(block.materia).bg} ${getSubjectColors(block.materia).border}`}',
    content
)

# Pattern 2
content = re.sub(
    r'className="flex flex-col md:flex-row items-start md:items-center justify-between p-3 md:p-4 border rounded-lg transition-colors gap-3"\s*style={{\s*backgroundColor: getSubjectColor\(block\.materia\),\s*borderColor: getSubjectBorderColor\(block\.materia\)\s*}}',
    r'className={`flex flex-col md:flex-row items-start md:items-center justify-between p-3 md:p-4 border rounded-lg transition-colors gap-3 ${getSubjectColors(block.materia).bg} ${getSubjectColors(block.materia).border}`}',
    content
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced in ScheduleGrid.tsx")
