const fs = require('fs');

const rawData = `1 Análisis Matemático I A – – 5
2 Álgebra y Geometría Analítica A – – 5
3 Física I A – – 5
4 Inglés I A – – 2
5 Lógica y Estructuras Discretas 1C-2C – – 3
6 Algoritmo y Estructura de Datos A – – 5
7 Arquitectura de Computadoras 2C-1C – – 4
8 Sistemas y Proceso de Negocios 1C-2C – – 3
11 Ingeniería y Sociedad 2C-1C – – 2
9 Análisis Matemático II A 1-2 – 5
10 Física II A 1-3 – 5
12 Inglés II A 4 – 2
13 Sintaxis y Semántica de los Lenguajes 1C-2C 5-6 – 4
14 Paradigmas de Programación 1C-2C 5-6 – 4
15 Sistemas Operativos A 7 – 4
16 Análisis de Sistemas de Información (Int) A 6-8 – 6
17 Probabilidad y Estadística 1C-2C 1-2 – 3
18 Economía 2C-1C – 1-2 3
19 Base de Datos 1C-2C 13-16 5-6 4
20 Desarrollo de Software 1C-2C 14-16 5-6 4
21 Comunicación de Datos A -- 3-7 4
22 Análisis Numérico 2C-1C 9 1-2 3
23 Diseño de Sistemas de Información (Int) A 14-16 4-6-8 6
99 Seminario Integrados (Analista)*** 2C 16 6-8-13-14 4
24 Legislación 2C-1C 11 -- 2
25 Ingeniería y Calidad de Software 2C-1C 19-20-23 13-14 3
26 Redes de Datos A 15-21 -- 4
27 Investigación Operativa A 17-22 -- 4
28 Simulación 1C-2C 17 9 3
29 Tecnologías Para la Automatización 2C-1C 10-22 9 3
30 Administración de Sistemas de Información(Int) A 18-23 16 6
31 Inteligencia Artificial 2C-1C 28 17-22 3
32 Ciencia de Datos 2C-1C 28 17-19 3
33 Sistemas de Gestión 1C-2C 18-27 23 4
34 Gestión Gerencial 1C-2C 24-30 18 3
35 Seguridad en los Sistemas de Información 1C-2C 26-30 20-21 3
36 Proyecto Final (Int)** A 25-26-30 12-20-23 6`;

const rawElectives = `3 Backend de Aplicaciones 2C 14-13 6 4
4 Green Software 1C-2C 30 20 3
4 Gestión Industrial de la Producción 1C 19 8-16 3
4 Gestión de la Mejora de los Procesos 1C-2C 19 8-16 3
4 Desarrollo y Operaciones devOPS 2C 19-20-23 13-14 3
4 Desarrollo de Aplicaciones Con Objetos 2C 13 6 2
4 Comunicación Multimedial en el desarrollo de Sistemas de Información 2C 19 8-16 3
4 Seguridad en el Desarrollo de Software 1C 19-20-23 8-15 3
4 Experiencia e Interfaces de Usuario 1C 23 - 3
5 Desarrollo de Tecnología Blockchain 2C 19-26 14-20 3
5 Gerenciamiento Estratégico 1C 30 20 3
5 Creatividad y Desarrollos en entornos virtuales 2C 23 20 3
5 Consultoría en Negocios Digitales 2C 30 20 3
5 Emprendimientos Tecnológicos 1C-2C 30 16-19 3
5 Habilidades Blandas 2C 30 - 3
5 Decisiones en Escenarios Complejos 1C-2C 27 - 3
5 Testing de Software 2C 25 19-20 3`;

let sql = `-- Seed generado automáticamente\n`;
sql += `DELETE FROM codigos_qr;\nDELETE FROM notas_aula;\nDELETE FROM situacion_academica;\nDELETE FROM inscripciones;\nDELETE FROM bloques_horarios;\nDELETE FROM comisiones;\nDELETE FROM periodos;\nDELETE FROM correlativas;\nDELETE FROM materias;\nDELETE FROM verificaciones_legajo;\nDELETE FROM permisos_compartidos;\nDELETE FROM usuarios;\nDELETE FROM planes_estudio;\nDELETE FROM carreras;\n\n`;

sql += `INSERT INTO carreras (id, nombre) VALUES (1, 'Ingeniería en Sistemas de Información');\n`;
sql += `INSERT INTO planes_estudio (id, carrera_id, nombre) VALUES (1, 1, 'Plan 2023');\n\n`;

const materias = [];
const correlativas = [];

const parseLevels = (lines, isElective = false) => {
  lines.split('\n').forEach(line => {
    line = line.trim();
    if(!line) return;
    
    // Custom logic to parse the messy OCR line
    let nivel, num, nombre, modalidad, reg, aprob, carga;
    
    if (isElective) {
      // 4 Green Software 1C-2C 30 20 3
      const parts = line.split(' ');
      nivel = parts[0];
      carga = parts[parts.length - 1]; // creditos
      aprob = parts[parts.length - 2];
      reg = parts[parts.length - 3];
      modalidad = parts[parts.length - 4];
      nombre = parts.slice(1, parts.length - 4).join(' ');
      num = 100 + materias.length; // dummy code for electives
    } else {
      // 1 Análisis Matemático I A – – 5
      const parts = line.split(' ');
      num = parts[0];
      carga = parts[parts.length - 1];
      aprob = parts[parts.length - 2];
      reg = parts[parts.length - 3];
      modalidad = parts[parts.length - 4];
      nombre = parts.slice(1, parts.length - 4).join(' ');
      
      // Determine level based on num for core subjects
      nivel = 1;
      if (parseInt(num) >= 9) nivel = 2;
      if (parseInt(num) >= 18) nivel = 3;
      if (parseInt(num) >= 24) nivel = 4;
      if (parseInt(num) >= 31) nivel = 5;
    }
    
    materias.push({
      id: parseInt(num),
      nombre,
      nivel: parseInt(nivel),
      modalidad,
      carga_horaria: parseInt(carga),
      tipo: isElective ? 'electiva' : 'obligatoria',
      numero_plan: isElective ? 'NULL' : parseInt(num)
    });

    const parseReqs = (str, tipo) => {
      if (str === '–' || str === '--' || str === '-') return;
      str.split('-').forEach(req => {
        if (!req || req === '–') return;
        correlativas.push({
          target: parseInt(num),
          source: parseInt(req),
          tipo
        });
      });
    };

    parseReqs(reg, 'regularizada');
    parseReqs(aprob, 'aprobada');
  });
};

parseLevels(rawData, false);
parseLevels(rawElectives, true);

// Insert Materias
materias.forEach(m => {
  sql += "INSERT INTO materias (id, plan_id, nombre, nivel, numero_plan, carga_horaria_semanal, modalidad, tipo) VALUES (" + m.id + ", 1, '" + m.nombre + "', " + m.nivel + ", " + m.numero_plan + ", " + m.carga_horaria + ", '" + m.modalidad + "', '" + m.tipo + "');\n";
});
sql += "\n";

// Insert Correlativas
correlativas.forEach(c => {
  sql += "INSERT INTO correlativas (materia_id, materia_requerida_id, estado_requerido) VALUES (" + c.target + ", " + c.source + ", '" + c.tipo + "');\n";
});

// Insert dummy commissions and blocks for a few subjects so it's usable
sql += "\n-- Crear periodo y comisiones de prueba\n";
sql += "INSERT INTO periodos (id, anio, numero_cuatrimestre) VALUES (1, 2026, 1);\n";

let comisionId = 1;
let bloqueId = 1;
materias.forEach(m => {
  // Just create 1 commission per subject to avoid huge DB size, maybe 2 for level 1
  const count = m.nivel === 1 ? 2 : 1;
  for(let i=1; i<=count; i++) {
    sql += "INSERT INTO comisiones (id, materia_id, periodo_id, docente, aula_oficial) VALUES (" + comisionId + ", " + m.id + ", 1, 'Prof. " + m.nombre.split(' ')[0] + "', 'Aula 10" + i + "');\n";
    // Add one block
    const dia = (m.nivel % 5) + 2; // Lunes a Viernes
    sql += "INSERT INTO bloques_horarios (id, comision_id, dia_semana, hora_inicio, hora_fin) VALUES (" + bloqueId + ", " + comisionId + ", " + dia + ", '18:00', '21:00');\n";
    comisionId++;
    bloqueId++;
  }
});

// Create test user
sql += "\n-- Crear usuario de prueba\n";
sql += "INSERT INTO usuarios (id, google_id, legajo, email_institucional, nombre_visible, plan_id) VALUES (1, 'jwt_placeholder_id_1', '12345', 'alumno@utn.frc.edu.ar', 'Alumno UTN', 1);\n";

fs.writeFileSync('db/seed_plan_2023.sql', sql);
console.log('SQL generated at db/seed_plan_2023.sql');
