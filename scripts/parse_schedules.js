const fs = require('fs');
const path = require('path');

const DOCS_DIR = path.join(__dirname, '../docs/cursos-horarios-y-materias-sistemas');
const OUTPUT_FILE = path.join(__dirname, '../db/seed_reales_final.sql');
const MATERIAS_JSON = path.join(__dirname, '../scratch/materias.json');

// Mapeos fuertes
const subjectMapping = {
  'AED': 6, 'AMI': 1, 'Álgebra': 2, 'AGA': 2, 'Física I': 3, 'Inglés I': 4, 'LED': 5, 'SPN': 8, 'ACO': 7, 'Ing y Soc': 11,
  'AMII': 9, 'AM2': 9, 'Física II': 10, 'FISII': 10, 'Inglés II': 12, 'SSL': 13, 'PPR': 14, 'SOP': 15, 'ASI': 16, 'EyE': 17, 'Prob y Est': 17, 'Prob y Est.': 17,
  'ECO': 18, 'Bda': 19, 'BD': 19, 'Dsw': 20, 'DS': 20, 'Cda': 21, 'CD': 21, 'Anm': 22, 'AN': 22, 'Dsi': 23, 'DSI': 23,
  'Leg': 24, 'ICS': 25, 'RdD': 26, 'Redes': 26, 'IO': 27, 'Sim': 28, 'TPA': 29, 'ASI (Int)': 30, 'ASI Int': 30,
  'IA': 31, 'IAR': 31, 'Ciencia de Datos': 32, 'SdG': 33, 'Sistemas de Gestión': 33, 'SG': 33, 'GG': 34, 'Seg': 35, 'Seguridad': 35, 'SSI': 35, 'Proy Final': 36,
  'Sem Integrador': 99, 'SI': 99, 'Legislación': 24, 'HB': 42, 'GEE': 41, 'TSO': 50,
  'GMP': 140, 'GIP': 139, 'ADSI': 30, 'IOP': 27, 'DAO': 142, 'SDS': 144, 'CMD': 143, 'CDEV': 148, 'DTB': 146, 'IAW': 52, 'ET': 150, 'CON': 149, 'DEC': 152,
  'CDD': 21, 'BDA': 137, 'BDD': 19, 'UIX': 145, ':---:': null
};

let dbMaterias = [];
if (fs.existsSync(MATERIAS_JSON)) {
  const data = JSON.parse(fs.readFileSync(MATERIAS_JSON, 'utf8'));
  dbMaterias = data[0].results;
}

const dayMap = { 'lunes': 2, 'martes': 3, 'miércoles': 4, 'miercoles': 4, 'jueves': 5, 'viernes': 6, 'sábado': 7, 'sabado': 7 };

function getSubjectId(acronymOrName) {
  const cleanName = acronymOrName.trim().replace(/\*/g, '');
  if (!cleanName || cleanName === '—' || cleanName === '-') return null;
  if (subjectMapping[cleanName]) return subjectMapping[cleanName];
  
  const match = dbMaterias.find(m => 
    m.nombre.toLowerCase() === cleanName.toLowerCase() ||
    m.nombre.toLowerCase().includes(cleanName.toLowerCase()) || 
    cleanName.toLowerCase().includes(m.nombre.toLowerCase())
  );
  if (match) return match.id;
  
  return null;
}

let comisionIdCounter = 1; // ID auto-incremental para base de datos local
const sqlStatements = [];
sqlStatements.push('-- Migración 1: Borrar todo lo anterior para recargar correcto');
sqlStatements.push('DELETE FROM inscripciones;');
sqlStatements.push('DELETE FROM notas_aula;');
sqlStatements.push('DELETE FROM bloques_horarios;');
sqlStatements.push('DELETE FROM comisiones;');
sqlStatements.push('\n-- Asegurar periodos');
sqlStatements.push('INSERT OR IGNORE INTO periodos (id, anio, numero_cuatrimestre) VALUES (1, 2026, 1);');
sqlStatements.push('INSERT OR IGNORE INTO periodos (id, anio, numero_cuatrimestre) VALUES (2, 2026, 2);');
sqlStatements.push('\n-- Inserciones nuevas');

// Map para agrupar bloques por comision (comisionNombre -> materiaId -> { cuatrimestre, bloques: [] })
const comisionesAgrupadas = {};

function addBlock(comision, turno, materiaId, cuatrimestre, dayInt, start, end) {
  const key = `${comision}_${materiaId}_${cuatrimestre}`;
  if (!comisionesAgrupadas[key]) {
    comisionesAgrupadas[key] = {
      nombre: comision,
      materia_id: materiaId,
      periodo_id: cuatrimestre,
      docente: 'Sin Asignar', // Could be parsed if available
      aula_oficial: 'TBD',
      bloques: []
    };
  }
  comisionesAgrupadas[key].bloques.push({ dia_semana: dayInt, hora_inicio: start, hora_fin: end });
}

const files = fs.readdirSync(DOCS_DIR).filter(f => f.endsWith('.md'));

files.forEach(file => {
  const content = fs.readFileSync(path.join(DOCS_DIR, file), 'utf8');
  const lines = content.split('\n');
  
  let currentComisionNombre = '';
  let currentTurno = '';
  let currentCuatrimestre = 1;
  let inMatrixTable = false;
  let inListTable = false;
  
  lines.forEach(line => {
    // Detect Comision
    const comisionMatch = line.match(/#.*\d+\\\.\s*Comisi.n\s+([^\(]+)(?:\((Turno [^\)]+)\))?/i) || 
                          line.match(/#\s*\*\*Comisi.n\s+([^\*\(]+)/i) ||
                          line.match(/#\s*\d+\.\s*Comisi.n\s+([^\(]+)/i);
    if (comisionMatch) {
      currentComisionNombre = comisionMatch[1].replace(/\*\*/g, '').replace(/\\/g, '').trim();
      currentTurno = comisionMatch[2] ? comisionMatch[2].replace(/\*\*/g, '').trim() : '';
      // Normalizar nombres si tienen multiples ej "1K1 / 1K1B" -> tomamos el 1ro
      currentComisionNombre = currentComisionNombre.split('/')[0].trim();
    }
    
    // Detect Cuatrimestre o Anual
    if (line.match(/1° Cuatrimestre/i)) currentCuatrimestre = 1;
    if (line.match(/2° Cuatrimestre/i)) currentCuatrimestre = 2;
    if (line.match(/Anual/i)) currentCuatrimestre = 1; // Suponiendo ID=1 para anuales
    
    if (line.trim().startsWith('| Horario | Lunes |')) {
      inMatrixTable = true; inListTable = false; return;
    }
    if (line.trim().startsWith('| Día | Turno |')) {
      inListTable = true; inMatrixTable = false; return;
    }
    if (line.includes('| :----') || line.includes('|:---') || line.includes('|----')) return;
    
    if (inMatrixTable && line.trim().startsWith('|')) {
      const cells = line.split('|').map(c => c.trim());
      cells.shift(); cells.pop();
      if (cells.length === 0) { inMatrixTable = false; return; }
      
      const timeStr = cells[0];
      if (!timeStr || !timeStr.includes('-')) return;
      const [start, end] = timeStr.split('-').map(t => t.trim().replace(/\\/g, '').trim());
      
      for (let i = 1; i <= 5; i++) {
        const subjectStr = cells[i];
        if (subjectStr && subjectStr !== '—' && subjectStr !== '-' && subjectStr !== '') {
          const subjects = subjectStr.split('/').map(s => s.trim());
          subjects.forEach(subject => {
            const matId = getSubjectId(subject);
            if (matId) {
              addBlock(currentComisionNombre, currentTurno, matId, currentCuatrimestre, i + 1, start, end);
            } else {
              console.warn(`[WARNING] No ID for subject "${subject}" in file ${file}`);
            }
          });
        }
      }
    }
    
    if (inListTable && line.trim().startsWith('|')) {
      const cells = line.split('|').map(c => c.trim());
      cells.shift(); cells.pop();
      if (cells.length === 0) { inListTable = false; return; }
      
      // | Día | Turno | Horario | Asignatura |
      const dayStr = cells[0].toLowerCase();
      const timeStr = cells[2];
      const subjectStr = cells[3];
      if (!timeStr || !timeStr.includes('-')) return;
      
      const subjects = subjectStr.split('/').map(s => s.trim());
      subjects.forEach(subject => {
        const matId = getSubjectId(subject);
        if (matId && dayMap[dayStr]) {
          const timeSegments = timeStr.split('y').map(s => s.trim());
          timeSegments.forEach(seg => {
             const [start, end] = seg.split('-').map(t => t.trim().replace(/\\/g, '').trim());
             addBlock(currentComisionNombre, currentTurno, matId, currentCuatrimestre, dayMap[dayStr], start, end);
          });
        }
      });
    }
    
    if (line.trim() === '') {
      inMatrixTable = false;
      inListTable = false;
    }
  });
});

let idCounter = 1000;
Object.values(comisionesAgrupadas).forEach(c => {
  sqlStatements.push(`INSERT INTO comisiones (id, materia_id, periodo_id, nombre, docente, aula_oficial) VALUES (${idCounter}, ${c.materia_id}, ${c.periodo_id}, '${c.nombre}', '${c.docente}', '${c.aula_oficial}');`);
  c.bloques.forEach(b => {
    sqlStatements.push(`INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES (${idCounter}, ${b.dia_semana}, '${b.hora_inicio}', '${b.hora_fin}');`);
  });
  idCounter++;
});

fs.writeFileSync(OUTPUT_FILE, sqlStatements.join('\n'));
console.log('SQL generado en db/seed_reales_final.sql');

