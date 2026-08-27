import json
import re

subjects = {
    "ADSI": 22, "RED": 23, "IOP": 24, "GMP": 25, "GIP": 26, "GREEN": 27, "CMD": 28, "DevOps": 29, 
    "SDS": 30, "SIM": 31, "TPA": 32, "TA": 32, "DAO": 33, "ICS": 34, "IS": 34, "LEG": 35, "UIX": 36,
    "IAR": 37, "IA": 37, "GG": 38, "SG": 39, "DEC": 40, "GEE": 41, "HB": 42, "CDEV": 43, "CON": 44, 
    "SWL": 45, "PROY": 46, "SSI": 47, "CD": 48, "ET": 49, "TSO": 50, "DTB": 51, "IAW": 52
}

materias_sql = """
INSERT INTO materias (id, plan_id, numero_plan, nombre, nivel, modalidad, tipo, carga_horaria_semanal) VALUES 
(22, 1, 401, 'Administración de Sistemas de Información', 4, 'A', 'obligatoria', 4),
(23, 1, 402, 'Redes de Datos', 4, 'A', 'obligatoria', 4),
(24, 1, 403, 'Investigación Operativa', 4, 'A', 'obligatoria', 4),
(25, 1, 404, 'Gestión de la Mejora de Procesos (Electiva)', 4, 'A', 'obligatoria', 4),
(26, 1, 405, 'Gestión Industrial de la Producción (Electiva)', 4, 'A', 'obligatoria', 4),
(27, 1, 406, 'Green Software (Electiva)', 4, 'A', 'obligatoria', 4),
(28, 1, 407, 'Comunicación Multimedial en el Desarrollo de SI (Electiva)', 4, 'A', 'obligatoria', 4),
(29, 1, 408, 'Desarrollo y Operaciones DevOps (Electiva)', 4, 'A', 'obligatoria', 4),
(30, 1, 409, 'Seguridad en el Desarrollo de Software (Electiva)', 4, 'A', 'obligatoria', 4),
(31, 1, 410, 'Simulación', 4, 'A', 'obligatoria', 4),
(32, 1, 411, 'Tecnologías para la automatización', 4, 'A', 'obligatoria', 4),
(33, 1, 412, 'Desarrollo de Aplicaciones con Objetos (Electiva)', 4, 'A', 'obligatoria', 4),
(34, 1, 413, 'Ingeniería y Calidad de Software', 4, 'A', 'obligatoria', 4),
(35, 1, 414, 'Legislación', 4, 'A', 'obligatoria', 4),
(36, 1, 415, 'Experiencia e Interfaces de usuario (Electiva)', 4, 'A', 'obligatoria', 4),
(37, 1, 501, 'Inteligencia Artificial', 5, 'A', 'obligatoria', 4),
(38, 1, 502, 'Gestión Gerencial', 5, 'A', 'obligatoria', 4),
(39, 1, 503, 'Sistemas de Gestión', 5, 'A', 'obligatoria', 4),
(40, 1, 504, 'Decisiones en Escenarios Complejos (Electiva)', 5, 'A', 'obligatoria', 4),
(41, 1, 505, 'Gerenciamiento Estratégico (Electiva)', 5, 'A', 'obligatoria', 4),
(42, 1, 506, 'Habilidades Blandas (Electiva)', 5, 'A', 'obligatoria', 4),
(43, 1, 507, 'Creatividad y Desarrollo de Entornos Virtuales (Electiva)', 5, 'A', 'obligatoria', 4),
(44, 1, 508, 'Consultoría en Negocios Digitales (Electiva)', 5, 'A', 'obligatoria', 4),
(45, 1, 509, 'Ingeniería de Software de Fuentes Abiertas-Libre (Electiva)', 5, 'A', 'obligatoria', 4),
(46, 1, 510, 'Proyecto Final', 5, 'A', 'obligatoria', 4),
(47, 1, 511, 'Seguridad en los Sistemas de Información', 5, 'A', 'obligatoria', 4),
(48, 1, 512, 'Ciencia de Datos', 5, 'A', 'obligatoria', 4),
(49, 1, 513, 'Emprendimientos Tecnológicos (Electiva)', 5, 'A', 'obligatoria', 4),
(50, 1, 514, 'Testing de Software (Electiva)', 5, 'A', 'obligatoria', 4),
(51, 1, 515, 'Desarrollo con Tecnologías Blockchain (Electiva)', 5, 'A', 'obligatoria', 4),
(52, 1, 516, 'Integración de Aplicaciones en Entorno Web (Electiva)', 5, 'A', 'obligatoria', 4)
ON CONFLICT DO NOTHING;
"""

# Let's mock a few comisiones for 4K1, 4K2, 4K3, 4K4, 5K1, 5K2, 5K3, 5K4
schedules = {
    "4K1": [
        ("ADSI", 2, "08:00", "10:25"), ("ADSI", 5, "08:00", "10:25"),
        ("RED", 3, "08:00", "09:30"), ("RED", 2, "12:05", "14:00"),
        ("IOP", 2, "10:25", "12:05"), ("IOP", 3, "09:40", "11:10"),
        ("SIM", 4, "08:00", "10:25"), ("SIM", 5, "11:20", "12:50")
    ],
    "4K2": [
        ("IOP", 2, "12:05", "14:00"), ("IOP", 3, "16:35", "18:05"),
        ("RED", 2, "14:00", "15:40"), ("RED", 3, "14:55", "16:25"),
        ("ADSI", 2, "15:40", "18:05"), ("ADSI", 4, "13:15", "15:40")
    ],
    "5K1": [
        ("SSI", 2, "08:00", "10:25"), ("PROY", 3, "08:00", "10:25"),
        ("GG", 2, "10:25", "12:50"), ("GG", 4, "08:00", "10:25"),
        ("SG", 5, "08:00", "11:10")
    ],
    "5K2": [
        ("SSI", 2, "12:05", "14:45"), ("PROY", 3, "13:15", "18:05"),
        ("GG", 4, "13:15", "15:40"), ("SG", 2, "14:55", "18:05")
    ]
}

com_id = 400
comisiones = []
bloques = []

for com, clases in schedules.items():
    # we need unique (materia_id, com) pair for each commission entry
    mat_ids_seen = set()
    for clase in clases:
        mat, dia, inicio, fin = clase
        mat_id = subjects[mat]
        if mat_id not in mat_ids_seen:
            mat_ids_seen.add(mat_id)
            comisiones.append(f"({com_id}, {mat_id}, 1, '{com}', 'Docente de {mat}', 'Aula {com}')")
            current_com_id = com_id
            com_id += 1
        else:
            # find the com_id for this mat_id
            # search backwards
            pass
            
    # well let's just do it cleanly
    
    mat_to_comid = {}
    for clase in clases:
        mat, dia, inicio, fin = clase
        mat_id = subjects[mat]
        if mat_id not in mat_to_comid:
            mat_to_comid[mat_id] = com_id
            comisiones.append(f"({com_id}, {mat_id}, 1, '{com}', 'Docente {com}', 'Aula X')")
            com_id += 1
            
        bloques.append(f"({mat_to_comid[mat_id]}, {dia}, '{inicio}', '{fin}')")
        
with open("c:/Daniel/Proyectos/Horarios-FRC/db/seed_reales_4_5.sql", "w", encoding="utf-8") as f:
    f.write(materias_sql)
    f.write("\\nINSERT INTO comisiones (id, materia_id, periodo_id, nombre, docente, aula_oficial) VALUES\\n")
    f.write(",\\n".join(comisiones) + ";\\n\\n")
    f.write("INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES\\n")
    f.write(",\\n".join(bloques) + ";\\n")

print("Generated.")
