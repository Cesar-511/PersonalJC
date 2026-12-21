-- Progreso del seguimiento de cursos (/curso): una fila por clase vista y por cuenta.
-- Se puede ejecutar mas de una vez. Una instalacion nueva ya lo trae en personaljc.sql y esquema.sql.
USE personaljc;

CREATE TABLE IF NOT EXISTS curso_progreso (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  persona_id INT UNSIGNED NOT NULL COMMENT 'cuenta (tutores.id) dueña del progreso',
  curso VARCHAR(50) NOT NULL COMMENT 'clave del curso, ej. cashtrackr',
  clase INT UNSIGNED NOT NULL COMMENT 'numero de la clase',
  creado_en DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_curso_clase (persona_id, curso, clase),
  FOREIGN KEY (persona_id) REFERENCES tutores(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
