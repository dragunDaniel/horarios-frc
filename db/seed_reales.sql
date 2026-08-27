-- Limpiar datos existentes
DELETE FROM bloques_horarios;
DELETE FROM comisiones;

-- Inserción de comisiones (id, materia_id, periodo_id, nombre, docente, aula_oficial)
-- 1 = AMI, 2 = Algebra, 3 = LED, 5 = Fisica I, 7 = SPN
INSERT INTO comisiones (id, materia_id, periodo_id, nombre, docente, aula_oficial) VALUES
(100, 1, 1, '1K1', 'Prof. 1K1', 'Aula 101'),
(101, 2, 1, '1K1', 'Prof. 1K1', 'Aula 101'),
(102, 5, 1, '1K1', 'Prof. 1K1', 'Aula 101'),
(103, 3, 1, '1K1', 'Prof. 1K1', 'Aula 101'),
(104, 7, 1, '1K1', 'Prof. 1K1', 'Aula 101'),
(105, 1, 1, '1K2', 'Prof. 1K2', 'Aula 102'),
(106, 2, 1, '1K2', 'Prof. 1K2', 'Aula 102'),
(107, 5, 1, '1K2', 'Prof. 1K2', 'Aula 102'),
(108, 3, 1, '1K2', 'Prof. 1K2', 'Aula 102'),
(109, 7, 1, '1K2', 'Prof. 1K2', 'Aula 102'),
(110, 1, 1, '1K3', 'Prof. 1K3', 'Aula 103'),
(111, 2, 1, '1K3', 'Prof. 1K3', 'Aula 103'),
(112, 5, 1, '1K3', 'Prof. 1K3', 'Aula 103'),
(113, 3, 1, '1K3', 'Prof. 1K3', 'Aula 103'),
(114, 7, 1, '1K3', 'Prof. 1K3', 'Aula 103');

-- Inserción de bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin)
-- Lunes=2, Martes=3, Miercoles=4, Jueves=5, Viernes=6
INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES
(100, 2, '08:00', '10:25'),
(100, 3, '08:00', '09:30'),
(101, 2, '10:25', '12:50'),
(101, 4, '12:05', '14:00'),
(102, 3, '09:40', '11:10'),
(102, 4, '09:40', '12:05'),
(103, 5, '08:00', '10:25'),
(103, 6, '10:25', '12:50'),
(104, 5, '10:25', '12:50'),
(104, 6, '08:00', '10:25'),
(105, 4, '09:40', '11:10'),
(105, 6, '11:20', '14:00'),
(106, 2, '10:25', '12:50'),
(106, 6, '08:00', '09:30'),
(107, 4, '11:20', '14:00'),
(107, 6, '09:40', '11:10'),
(108, 5, '08:00', '10:25'),
(108, 3, '10:25', '12:50'),
(109, 3, '08:00', '10:25'),
(109, 5, '10:25', '12:50'),
(110, 2, '10:25', '12:05'),
(110, 3, '08:00', '10:25'),
(111, 2, '08:00', '10:25'),
(111, 3, '10:25', '12:05'),
(112, 3, '12:05', '14:00'),
(112, 6, '08:00', '10:25'),
(113, 4, '08:00', '10:25'),
(113, 5, '10:25', '12:50'),
(114, 4, '10:25', '12:50'),
(114, 5, '08:00', '10:25');
