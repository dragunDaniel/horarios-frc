import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\app\dashboard\perfil\page.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace input for nombre_visible
content = re.sub(
    r'<input[^>]*placeholder="Nombre visible"[^>]*/>',
    r'<div><label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">Nombre Visible</label><input type="text" className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm" value={editForm.nombre_visible} onChange={e => setEditForm({...editForm, nombre_visible: e.target.value})} placeholder="Daniel" /></div>',
    content
)

# Replace input for foto_url
content = re.sub(
    r'<input[^>]*placeholder="URL de la foto"[^>]*/>',
    r'<div><label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">URL de Foto de Perfil</label><input type="text" className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm" value={editForm.foto_url} onChange={e => setEditForm({...editForm, foto_url: e.target.value})} placeholder="https://..." /></div>',
    content
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated inputs with simpler regex")
