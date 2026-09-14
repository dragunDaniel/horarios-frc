-- Migración: Agregar columna aula a bloques_horarios para soportar aulas distintas por día de cursada
ALTER TABLE bloques_horarios ADD COLUMN aula TEXT;
