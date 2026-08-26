-- Seed para Materias (Ingeniería en Sistemas - Plan 2023)
-- Asume que ya existen carrera_id = 1 y plan_id = 1 (del seed.sql anterior)

-- PERIODO ACTUAL
INSERT INTO periodos (id, anio, numero_cuatrimestre) VALUES (1, 2024, 1);

-- MATERIAS AÑO 1
INSERT INTO materias (id, plan_id, numero_plan, nombre, nivel, modalidad, tipo, carga_horaria_semanal) 
VALUES 
(1, 1, 1, 'Análisis Matemático I', 1, 'A', 'obligatoria', 6),
(2, 1, 2, 'Álgebra y Geometría Analítica', 1, 'A', 'obligatoria', 5),
(3, 1, 3, 'Matemática Discreta', 1, 'A', 'obligatoria', 3),
(7, 1, 4, 'Sistemas y Organizaciones', 1, 'A', 'obligatoria', 3);

-- MATERIAS AÑO 2
INSERT INTO materias (id, plan_id, numero_plan, nombre, nivel, modalidad, tipo, carga_horaria_semanal) 
VALUES 
(4, 1, 11, 'Análisis Matemático II', 2, 'A', 'obligatoria', 5),
(5, 1, 12, 'Física I', 2, 'A', 'obligatoria', 5);

-- MATERIAS AÑO 3
INSERT INTO materias (id, plan_id, numero_plan, nombre, nivel, modalidad, tipo, carga_horaria_semanal) 
VALUES 
(6, 1, 21, 'Física II', 3, 'A', 'obligatoria', 5);


-- CORRELATIVAS (según documento de correlativas)
-- AM2 requiere AM1 y AGA
INSERT INTO correlativas (materia_id, materia_requerida_id, estado_requerido) VALUES 
(4, 1, 'regularizada'),
(4, 2, 'regularizada');

-- Física I no requiere previas (para cursar) o requiere AM1? En el grafo parece suelta, pero en UTN requiere AM1.
INSERT INTO correlativas (materia_id, materia_requerida_id, estado_requerido) VALUES 
(5, 1, 'regularizada');

-- Física II requiere Física I y AM2
INSERT INTO correlativas (materia_id, materia_requerida_id, estado_requerido) VALUES 
(6, 5, 'regularizada'),
(6, 4, 'regularizada');


-- COMISIONES (Cursos disponibles para el periodo actual)
-- 2K1, 2K2, etc.
INSERT INTO comisiones (id, materia_id, periodo_id, docente, aula_oficial) VALUES 
(1, 4, 1, 'Prof. Perez (AM2)', 'Aula 402'),
(2, 5, 1, 'Prof. Gomez (Fis1)', 'Aula Magna'),
(3, 6, 1, 'Prof. Rodriguez (Fis2)', 'Aula 105'),
(4, 7, 1, 'Prof. Martinez (SyO)', 'Lab 2');

-- BLOQUES HORARIOS (Lunes a Viernes, de 1=Domingo a 7=Sábado. Lunes=2, Martes=3, Miércoles=4, Jueves=5)
-- AM2 (Lunes 08:00 a 12:00)
INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES 
(1, 2, '08:00', '12:00');

-- Física 1 (Miércoles 10:00 a 13:00)
INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES 
(2, 4, '10:00', '13:00');

-- Física 2 (Jueves 16:00 a 20:00)
INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES 
(3, 5, '16:00', '20:00');

-- Sis y Org (Martes 14:00 a 18:00)
INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES 
(4, 3, '14:00', '18:00');

-- Opcional: Inscribir automáticamente al primer usuario de la base de datos a estas materias de prueba.
-- Para que al iniciar sesión ya tenga algo en el ScheduleGrid.
INSERT INTO inscripciones (usuario_id, comision_id)
SELECT id, 1 FROM usuarios ORDER BY id LIMIT 1;

INSERT INTO inscripciones (usuario_id, comision_id)
SELECT id, 2 FROM usuarios ORDER BY id LIMIT 1;

INSERT INTO situacion_academica (usuario_id, materia_id, estado)
SELECT id, 1, 'aprobada' FROM usuarios ORDER BY id LIMIT 1;

INSERT INTO situacion_academica (usuario_id, materia_id, estado)
SELECT id, 2, 'aprobada' FROM usuarios ORDER BY id LIMIT 1;

INSERT INTO situacion_academica (usuario_id, materia_id, estado)
SELECT id, 4, 'regular' FROM usuarios ORDER BY id LIMIT 1;

INSERT INTO situacion_academica (usuario_id, materia_id, estado)
SELECT id, 5, 'cursando' FROM usuarios ORDER BY id LIMIT 1;
