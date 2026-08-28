import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\components\features\SubjectGraph.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Add state and useEffect for theme
imports_pattern = r'import \{ useEffect, useMemo, useState \} from "react";'
new_imports = r'import { useEffect, useMemo, useState } from "react";'

if 'const [isDark, setIsDark]' not in content:
    state_pattern = r'const \[searchQuery, setSearchQuery\] = useState\(\'\'\);'
    new_state = r'''const [searchQuery, setSearchQuery] = useState('');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);'''
    content = content.replace(state_pattern, new_state)

# Replace colorMode="system"
content = content.replace('colorMode="system"', 'colorMode={isDark ? "dark" : "light"}')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated SubjectGraph theme sync")
