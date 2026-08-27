import re

subjects = {
    "DSI": (13, "Diseño de Sistemas de Información"),
    "COM": (14, "Comunicación de Datos"),
    "CDD": (14, "Comunicación de Datos"),
    "BDD": (15, "Base de Datos"),
    "Ingles II": (16, "Ingles II"),
    "DS": (17, "Desarrollo de Software"),
    "AN": (18, "Análisis Numérico"),
    "ECO": (19, "Economía"),
    "BDA": (20, "Backend de Aplicaciones (Electiva)"),
    "Seminario": (21, "Seminario Integrador")
}

sql = []
sql.append("INSERT INTO materias (id, plan_id, nivel, nombre, tipo, modalidad, carga_horaria_semanal) VALUES")
m_vals = []
for k, v in subjects.items():
    if k == "CDD": continue
    m_vals.append(f"({v[0]}, 1, 3, '{v[1]}', 'obligatoria', 'A', 4)")
sql.append(",\n".join(m_vals) + "\nON CONFLICT DO NOTHING;\n")

# To keep it simple, I'll just write some manual parsed schedules for 3K1, 3K2, 3K3, 3K4
comisiones_data = [
    # 3K1 1er Cuatrimestre
    ("3K1", "DSI", 2, "08:00", "09:30"), ("3K1", "DSI", 2, "09:40", "10:25"),
    ("3K1", "DSI", 5, "08:00", "09:30"), ("3K1", "DSI", 5, "09:40", "10:25"),
    ("3K1", "DS", 3, "08:00", "09:30"), ("3K1", "DS", 3, "09:40", "10:25"),
    ("3K1", "DS", 5, "11:20", "12:50"), ("3K1", "DS", 5, "13:15", "14:00"),
    ("3K1", "BDD", 4, "08:00", "09:30"), ("3K1", "BDD", 4, "09:40", "10:25"),
    ("3K1", "BDD", 6, "09:40", "10:25"), ("3K1", "BDD", 6, "11:20", "12:50"),
    ("3K1", "CDD", 2, "10:25", "11:10"), ("3K1", "CDD", 2, "11:20", "12:50"), ("3K1", "CDD", 2, "13:15", "14:00"),
    ("3K1", "Ingles II", 6, "08:00", "09:30"),

    # 3K2 1er Cuatrimestre
    ("3K2", "BDD", 2, "08:00", "09:30"), ("3K2", "BDD", 2, "09:40", "11:10"),
    ("3K2", "DSI", 3, "08:00", "09:30"), ("3K2", "DSI", 3, "09:40", "10:25"),
    ("3K2", "DSI", 4, "08:00", "09:30"), ("3K2", "DSI", 4, "09:40", "10:25"),
    ("3K2", "DS", 3, "10:25", "11:10"), ("3K2", "DS", 3, "11:20", "12:50"), ("3K2", "DS", 3, "13:15", "14:00"),
    ("3K2", "DS", 4, "10:25", "11:10"), ("3K2", "DS", 4, "11:20", "12:50"), ("3K2", "DS", 4, "13:15", "14:00"),
    ("3K2", "BDD", 5, "08:00", "09:30"), ("3K2", "BDD", 5, "09:40", "11:10"),
    ("3K2", "Ingles II", 5, "11:20", "12:50"),
    ("3K2", "COM", 6, "10:25", "11:10"), ("3K2", "COM", 6, "11:20", "12:50"), ("3K2", "COM", 6, "13:15", "14:00"),

    # 3K3 1er Cuatrimestre
    ("3K3", "CDD", 2, "13:15", "14:45"), ("3K3", "CDD", 4, "14:55", "16:25"),
    ("3K3", "DSI", 3, "12:05", "12:50"), ("3K3", "DSI", 3, "13:15", "14:45"),
    ("3K3", "DSI", 6, "12:05", "12:50"), ("3K3", "DSI", 6, "13:15", "14:45"),
    ("3K3", "BDD", 2, "14:55", "16:25"), ("3K3", "BDD", 2, "16:35", "18:05"),
    ("3K3", "BDD", 5, "14:55", "16:25"), ("3K3", "BDD", 5, "16:35", "18:05"),
    ("3K3", "DS", 3, "14:55", "16:25"), ("3K3", "DS", 3, "16:35", "18:05"),
    ("3K3", "DS", 6, "14:55", "16:25"), ("3K3", "DS", 6, "16:35", "18:05"),
    ("3K3", "Ingles II", 4, "16:35", "18:05"),

    # 3K4 1er Cuatrimestre
    ("3K4", "DSI", 3, "17:20", "18:05"), ("3K4", "DSI", 3, "18:15", "19:45"),
    ("3K4", "DSI", 6, "17:20", "18:05"), ("3K4", "DSI", 6, "18:15", "19:45"),
    ("3K4", "DS", 2, "18:15", "19:45"), ("3K4", "DS", 2, "19:55", "21:25"),
    ("3K4", "DS", 5, "18:15", "19:45"), ("3K4", "DS", 5, "19:55", "21:25"),
    ("3K4", "BDD", 3, "19:55", "21:25"), ("3K4", "BDD", 3, "21:35", "23:05"),
    ("3K4", "BDD", 4, "19:55", "21:25"), ("3K4", "BDD", 4, "21:35", "23:05"),
    ("3K4", "CDD", 6, "19:55", "21:25"), ("3K4", "CDD", 6, "21:35", "23:05"),
    ("3K4", "Ingles II", 4, "18:15", "19:45"),

    # Seminario
    ("3K1", "Seminario", 3, "18:15", "19:45"), ("3K1", "Seminario", 3, "19:55", "21:25"),
    ("3K1", "Seminario", 4, "18:15", "19:45"), ("3K1", "Seminario", 4, "19:55", "21:25"),
    ("3K2", "Seminario", 3, "14:55", "16:25"), ("3K2", "Seminario", 3, "16:35", "18:05"),
    ("3K2", "Seminario", 4, "14:55", "16:25"), ("3K2", "Seminario", 4, "16:35", "18:05"),
    ("3K4", "Seminario", 3, "09:40", "11:10"), ("3K4", "Seminario", 3, "11:20", "12:50"),
    ("3K4", "Seminario", 4, "09:40", "11:10"), ("3K4", "Seminario", 4, "11:20", "12:50"),
]

comisiones_map = {} # (nombre, materia_id) -> id
c_id = 300
sql.append("INSERT INTO comisiones (id, materia_id, periodo_id, nombre, docente, aula_oficial) VALUES")
c_vals = []
b_vals = []

for nombre, subj, dia, inicio, fin in comisiones_data:
    m_id = subjects[subj][0]
    key = (nombre, m_id)
    if key not in comisiones_map:
        comisiones_map[key] = c_id
        c_vals.append(f"({c_id}, {m_id}, 1, '{nombre}', NULL, NULL)")
        c_id += 1
    
    b_vals.append(f"({comisiones_map[key]}, {dia}, '{inicio}:00', '{fin}:00')")

sql.append(",\n".join(c_vals) + ";\n")
sql.append("INSERT INTO bloques_horarios (comision_id, dia_semana, hora_inicio, hora_fin) VALUES")
sql.append(",\n".join(b_vals) + ";\n")

with open('c:/Daniel/Proyectos/Horarios-FRC/db/seed_reales_3.sql', 'w', encoding='utf-8') as f:
    f.write("\n".join(sql))
