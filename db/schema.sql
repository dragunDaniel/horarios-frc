-- ============================================================================
-- Horarios FRC — Esquema de base de datos (Cloudflare D1 / SQLite)
-- Version 1.0 — Agosto 2026
--
-- D1 aplica PRAGMA foreign_keys = ON en todas las queries y migraciones por
-- defecto (a diferencia de SQLite estandar, donde hay que activarlo a mano).
-- No hace falta declararlo. Ojo con ON DELETE CASCADE al escribir migraciones
-- futuras: D1 no permite desactivar foreign_keys por completo durante una
-- migracion (solo diferirlas con PRAGMA defer_foreign_keys), asi que un
-- CASCADE mal puesto puede borrar datos en cascada durante un ALTER TABLE.
-- Ver: https://developers.cloudflare.com/d1/sql-api/foreign-keys/
--
-- Orden de creacion: cada tabla solo referencia tablas ya creadas antes.
-- ============================================================================


-- ============================================================================
-- DATOS OFICIALES (los carga un administrador, una vez por cuatrimestre)
-- ============================================================================

CREATE TABLE carreras (
    id      INTEGER PRIMARY KEY,
    nombre  TEXT NOT NULL UNIQUE
);

CREATE TABLE planes_estudio (
    id          INTEGER PRIMARY KEY,
    carrera_id  INTEGER NOT NULL REFERENCES carreras(id),
    nombre      TEXT NOT NULL,
    UNIQUE (carrera_id, nombre)
);

CREATE TABLE materias (
    id                      INTEGER PRIMARY KEY,
    plan_id                 INTEGER NOT NULL REFERENCES planes_estudio(id),
    numero_plan             INTEGER,                       -- null en electivas
    nombre                  TEXT NOT NULL,
    nivel                   INTEGER NOT NULL CHECK (nivel BETWEEN 1 AND 5),
    modalidad               TEXT NOT NULL CHECK (modalidad IN ('A','1C','2C','1C-2C','2C-1C')),
    tipo                    TEXT NOT NULL CHECK (tipo IN ('obligatoria','electiva')),
    carga_horaria_semanal   INTEGER,                       -- null en electivas
    creditos                INTEGER,                       -- null en obligatorias
    fecha_actualizacion     TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (plan_id, numero_plan)
);
CREATE INDEX idx_materias_plan   ON materias(plan_id);
CREATE INDEX idx_materias_nivel  ON materias(nivel);

-- Correlativas: siempre "para cursar". Una fila por cada materia previa
-- exigida (regularizada o aprobada) para poder cursar materia_id.
CREATE TABLE correlativas (
    id                     INTEGER PRIMARY KEY,
    materia_id             INTEGER NOT NULL REFERENCES materias(id),
    materia_requerida_id   INTEGER NOT NULL REFERENCES materias(id),
    estado_requerido       TEXT NOT NULL CHECK (estado_requerido IN ('regularizada','aprobada')),
    CHECK (materia_id != materia_requerida_id),
    UNIQUE (materia_id, materia_requerida_id)
);
CREATE INDEX idx_correlativas_materia            ON correlativas(materia_id);
CREATE INDEX idx_correlativas_materia_requerida  ON correlativas(materia_requerida_id);

-- Requisitos especiales "para rendir" (hoy: Proyecto Final y Seminario
-- Integrador). Separado de correlativas porque no exige una materia puntual,
-- sino un tramo completo del plan mas, opcionalmente, creditos de electivas.
CREATE TABLE requisitos_finales_especiales (
    id                              INTEGER PRIMARY KEY,
    materia_id                      INTEGER NOT NULL UNIQUE REFERENCES materias(id),
    materia_limite_numero_plan      INTEGER,   -- aprobar todas las obligatorias con numero_plan <= este valor
    creditos_electivas_minimos      INTEGER,   -- creditos minimos acumulados en electivas aprobadas
    descripcion                     TEXT
);

CREATE TABLE periodos (
    id                    INTEGER PRIMARY KEY,
    anio                  INTEGER NOT NULL,
    numero_cuatrimestre   INTEGER NOT NULL CHECK (numero_cuatrimestre IN (1,2)),
    UNIQUE (anio, numero_cuatrimestre)
);

CREATE TABLE comisiones (
    id                     INTEGER PRIMARY KEY,
    materia_id             INTEGER NOT NULL REFERENCES materias(id),
    periodo_id             INTEGER NOT NULL REFERENCES periodos(id),
    nombre                 TEXT,
    docente                TEXT,
    aula_oficial           TEXT,
    fecha_actualizacion    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_comisiones_materia_periodo ON comisiones(materia_id, periodo_id);
CREATE INDEX idx_comisiones_periodo         ON comisiones(periodo_id);

-- Tabla aparte de comisiones porque una comision puede reunirse mas de un
-- dia a la semana, con horarios distintos cada vez.
CREATE TABLE bloques_horarios (
    id            INTEGER PRIMARY KEY,
    comision_id   INTEGER NOT NULL REFERENCES comisiones(id) ON DELETE CASCADE,
    dia_semana    INTEGER NOT NULL CHECK (dia_semana BETWEEN 1 AND 7),  -- 1=domingo .. 7=sabado
    hora_inicio   TEXT NOT NULL,   -- "HH:MM"
    hora_fin      TEXT NOT NULL,
    aula          TEXT,            -- Aula fisica especifica para este dia/bloque
    CHECK (hora_fin > hora_inicio)
);
CREATE INDEX idx_bloques_comision ON bloques_horarios(comision_id);

CREATE TABLE edificios (
    id                  INTEGER PRIMARY KEY,
    nombre              TEXT NOT NULL,
    rango_aulas         TEXT,
    imagen_plano_url    TEXT
);


-- ============================================================================
-- DATOS PERSONALES (cada usuario genera y controla los suyos)
-- ============================================================================

CREATE TABLE usuarios (
    id                     INTEGER PRIMARY KEY,
    google_id              TEXT NOT NULL UNIQUE,
    legajo                 TEXT NOT NULL UNIQUE,
    legajo_verificado      INTEGER NOT NULL DEFAULT 0 CHECK (legajo_verificado IN (0,1)),
    email_institucional    TEXT,                       -- se completa cuando se implemente RF-04c
    nombre_visible         TEXT NOT NULL,
    foto_url               TEXT,
    plan_id                INTEGER NOT NULL REFERENCES planes_estudio(id),
    rol                    TEXT NOT NULL DEFAULT 'estudiante' CHECK (rol IN ('estudiante','administrador')),
    fecha_creacion         TEXT NOT NULL DEFAULT (datetime('now'))
    -- la carrera del usuario se deriva de plan_id -> planes_estudio.carrera_id,
    -- no se duplica aca para evitar guardar dos veces el mismo dato.
);

-- RF-04c (version futura): verificacion de legajo via correo institucional.
-- Mismo patron que codigos_qr: token de un solo uso con expiracion corta.
CREATE TABLE verificaciones_legajo (
    token                   TEXT PRIMARY KEY,
    usuario_id              INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    email_institucional     TEXT NOT NULL,
    estado                  TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','confirmado','expirado')),
    fecha_creacion          TEXT NOT NULL DEFAULT (datetime('now')),
    fecha_expiracion        TEXT NOT NULL
);
CREATE INDEX idx_verificaciones_usuario ON verificaciones_legajo(usuario_id);

CREATE TABLE inscripciones (
    id             INTEGER PRIMARY KEY,
    usuario_id     INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    comision_id    INTEGER NOT NULL REFERENCES comisiones(id),
    UNIQUE (usuario_id, comision_id)
    -- nunca se borran filas viejas al cambiar de cuatrimestre: eso es lo que
    -- permite RF-09/RF-10 (consultar y cargar horarios de otros periodos).
);
CREATE INDEX idx_inscripciones_usuario   ON inscripciones(usuario_id);
CREATE INDEX idx_inscripciones_comision  ON inscripciones(comision_id);

CREATE TABLE situacion_academica (
    id                      INTEGER PRIMARY KEY,
    usuario_id              INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    materia_id              INTEGER NOT NULL REFERENCES materias(id),
    estado                  TEXT NOT NULL CHECK (estado IN ('aprobada','regular','cursando','libre','pendiente')),
    nota_final              INTEGER CHECK (nota_final BETWEEN 0 AND 10),
    fecha_actualizacion     TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (usuario_id, materia_id)
    -- "bloqueada" (para el grafo) NO se guarda aca: es un estado calculado
    -- en el momento (pendiente + correlativas sin cumplir). Ver notas de diseno.
);
CREATE INDEX idx_situacion_usuario ON situacion_academica(usuario_id);

CREATE TABLE notas_aula (
    id                      INTEGER PRIMARY KEY,
    usuario_id              INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    comision_id             INTEGER NOT NULL REFERENCES comisiones(id),
    aula_actualizada        TEXT NOT NULL,
    fecha_actualizacion     TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (usuario_id, comision_id)
);
CREATE INDEX idx_notas_aula_usuario ON notas_aula(usuario_id);

-- El QR en si (RF-21/22/23). Las dos casillas de que se comparte se eligen
-- ACA, al generarlo -- no despues, al canjearlo (ver notas de diseno).
CREATE TABLE codigos_qr (
    token                            TEXT PRIMARY KEY,   -- string aleatorio, no adivinable
    usuario_id                       INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    comparte_horario                 INTEGER NOT NULL DEFAULT 0 CHECK (comparte_horario IN (0,1)),
    comparte_situacion_academica     INTEGER NOT NULL DEFAULT 0 CHECK (comparte_situacion_academica IN (0,1)),
    estado                           TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','usado','expirado')),
    fecha_creacion                   TEXT NOT NULL DEFAULT (datetime('now')),
    fecha_expiracion                 TEXT NOT NULL,
    CHECK (comparte_horario = 1 OR comparte_situacion_academica = 1)
);
CREATE INDEX idx_qr_usuario ON codigos_qr(usuario_id);

-- El permiso resultante, una vez canjeado el QR (RF-24/25/26). Independiente
-- del codigo_qr que le dio origen: el QR expira y se descarta, el permiso
-- persiste hasta que se revoca.
CREATE TABLE permisos_compartidos (
    id                              INTEGER PRIMARY KEY,
    usuario_otorga_id               INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    usuario_recibe_id               INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    comparte_horario                INTEGER NOT NULL DEFAULT 0 CHECK (comparte_horario IN (0,1)),
    comparte_situacion_academica    INTEGER NOT NULL DEFAULT 0 CHECK (comparte_situacion_academica IN (0,1)),
    estado                          TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo','revocado')),
    fecha_otorgado                  TEXT NOT NULL DEFAULT (datetime('now')),
    fecha_revocado                  TEXT,
    CHECK (usuario_otorga_id != usuario_recibe_id),
    UNIQUE (usuario_otorga_id, usuario_recibe_id)
    -- revocar y volver a compartir = UPDATE de esta misma fila (estado y
    -- fechas), no un INSERT nuevo. Asi queda historial de que hubo acceso.
);
CREATE INDEX idx_permisos_otorga  ON permisos_compartidos(usuario_otorga_id);
CREATE INDEX idx_permisos_recibe  ON permisos_compartidos(usuario_recibe_id);
