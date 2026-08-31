-- Actualización de materias electivas y créditos para Plan 2023 (UTN FRC)

-- 3° Año (4 créditos requeridos)
UPDATE materias SET creditos = 4, tipo = 'electiva', nivel = 3 WHERE id = 137;

-- 4° Año (6 créditos requeridos)
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 139; -- Gestión Industrial de la Producción
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 140; -- Gestión de la Mejora de los Procesos
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 141; -- Desarrollo y Operaciones DevOps
UPDATE materias SET creditos = 2, tipo = 'electiva', nivel = 4 WHERE id = 142; -- Desarrollo de Aplicaciones con Objetos
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 143; -- Comunicación Multimedial
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 144; -- Seguridad en el Desarrollo de Software
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 4 WHERE id = 145; -- Experiencia e Interfaces de Usuario

-- 5° Año (10 créditos requeridos)
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 138; -- Green Software (Nivel 5)
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 146; -- Blockchain
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 147; -- Gerenciamiento Estratégico
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 148; -- Creatividad y Desarrollo en Entornos Virtuales
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 149; -- Consultoría en Negocios Digitales
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 150; -- Emprendimientos Tecnológicos
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 151; -- Habilidades Blandas
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 152; -- Decisiones en Escenarios Complejos
UPDATE materias SET creditos = 3, tipo = 'electiva', nivel = 5 WHERE id = 153; -- Testing de Software

-- Nuevas Electivas de 5° Año
INSERT INTO materias (id, plan_id, nombre, nivel, numero_plan, carga_horaria_semanal, modalidad, tipo, creditos)
VALUES 
(154, 1, 'Integración de Aplicaciones en Entorno Web', 5, NULL, 3, '2C', 'electiva', 3),
(155, 1, 'Ingeniería de Software de fuentes abiertas/libres', 5, NULL, 3, '2C', 'electiva', 3)
ON CONFLICT (id) DO UPDATE SET 
  nombre = excluded.nombre,
  nivel = excluded.nivel,
  tipo = excluded.tipo,
  creditos = excluded.creditos;

-- Asegurar que todas las materias obligatorias tengan tipo = 'obligatoria' y creditos = NULL
UPDATE materias SET tipo = 'obligatoria', creditos = NULL WHERE id NOT IN (137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155);
