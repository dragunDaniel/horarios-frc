const fs = require('fs');
const filepath = "src/app/dashboard/perfil/page.tsx";

let content = fs.readFileSync(filepath, 'utf8');

// replace first input
const start1 = content.indexOf('placeholder="Nombre visible"');
if (start1 !== -1) {
    const startTag = content.lastIndexOf('<input', start1);
    const endTag = content.indexOf('/>', start1) + 2;
    const oldInput = content.substring(startTag, endTag);
    const newInput = `<div>
                    <label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">Nombre Visible</label>
                    <input 
                      type="text" 
                      className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm focus:outline-none focus:border-primary transition-colors" 
                      value={editForm.nombre_visible}
                      onChange={e => setEditForm({...editForm, nombre_visible: e.target.value})}
                      placeholder="Daniel"
                    />
                  </div>`;
    content = content.replace(oldInput, newInput);
}

const start2 = content.indexOf('placeholder="URL de la foto"');
if (start2 !== -1) {
    const startTag = content.lastIndexOf('<input', start2);
    const endTag = content.indexOf('/>', start2) + 2;
    const oldInput = content.substring(startTag, endTag);
    const newInput = `<div>
                    <label className="block text-xs font-mono text-on-surface-variant mb-1.5 uppercase tracking-widest">URL de Foto de Perfil</label>
                    <input 
                      type="text" 
                      className="w-full bg-surface-container border border-surface-container-high text-primary px-3 py-2 rounded font-body-sm focus:outline-none focus:border-primary transition-colors" 
                      value={editForm.foto_url}
                      onChange={e => setEditForm({...editForm, foto_url: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>`;
    content = content.replace(oldInput, newInput);
}

fs.writeFileSync(filepath, content, 'utf8');
console.log("Done");
