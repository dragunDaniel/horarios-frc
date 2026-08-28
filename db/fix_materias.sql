-- Fix Seminario Integrador
UPDATE materias SET nivel = 3, nombre = 'Seminario Integrador (Analista)' WHERE id = 99;

-- Remove references in other tables
DELETE FROM situacion_academica WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152);
DELETE FROM inscripciones WHERE comision_id IN (SELECT id FROM comisiones WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152));
DELETE FROM notas_aula WHERE comision_id IN (SELECT id FROM comisiones WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152));
DELETE FROM bloques_horarios WHERE comision_id IN (SELECT id FROM comisiones WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152));
DELETE FROM comisiones WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152);
DELETE FROM correlativas WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152) OR materia_requerida_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152);
DELETE FROM requisitos_finales_especiales WHERE materia_id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152);

-- Remove duplicate subjects that were created without (Electiva) or had duplicate entries
DELETE FROM materias WHERE id IN (48, 39, 38, 47, 37, 151, 147, 153, 148, 146, 150, 149, 152);
