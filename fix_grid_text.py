import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\components\features\ScheduleGrid.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Pattern 1: Grid View
content = re.sub(
    r'<h3 className="font-semibold text-\[11px\] md:text-xs text-primary mb-1 \nleading-tight">\{block.materia\}</h3>\s*<p className="text-\[9px\] md:text-\[10px\] font-mono text-on-surface-variant \ntruncate">\{block.aula_oficial\} .*? \{block.hora_inicio\} - \{block.hora_fin\}</p>',
    r'<h3 className={`font-semibold text-[11px] md:text-xs mb-1 leading-tight ${getSubjectColors(block.materia).text}`}>{block.materia}</h3>\n                            <p className={`text-[9px] md:text-[10px] font-mono truncate ${getSubjectColors(block.materia).text} opacity-70`}>{block.aula_oficial} • {block.hora_inicio} - {block.hora_fin}</p>',
    content,
    flags=re.DOTALL
)

# Fix pill in Grid View
content = re.sub(
    r'<span className="inline-block px-1.5 py-0.5 text-\[9px\] font-mono border \nborder-outline-variant/50 bg-white/60 dark:bg-black/40 text-on-surface-variant rounded w-fit uppercase">',
    r'<span className={`inline-block px-1.5 py-0.5 text-[9px] font-mono border border-black/20 bg-black/40 rounded w-fit uppercase ${getSubjectColors(block.materia).text}`}>',
    content,
    flags=re.DOTALL
)

# Pattern 2: List View
content = re.sub(
    r'<h4 className="font-bold text-primary font-body-sm mb-1">\{block.materia\}</h4>\s*<p className="text-\[11px\] font-mono text-on-surface-variant \ntruncate">\{block.docente\}</p>',
    r'<h4 className={`font-bold font-body-sm mb-1 ${getSubjectColors(block.materia).text}`}>{block.materia}</h4>\n                              <p className={`text-[11px] font-mono truncate ${getSubjectColors(block.materia).text} opacity-70`}>{block.docente}</p>',
    content,
    flags=re.DOTALL
)

# Fix pills in List View
content = re.sub(
    r'text-primary \nbg-white/60 dark:bg-black/40',
    r'text-white bg-black/40 border-black/20',
    content,
    flags=re.DOTALL
)
content = re.sub(
    r'border-outline-variant/50',
    r'border-black/20',
    content,
    flags=re.DOTALL
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated ScheduleGrid text colors")
