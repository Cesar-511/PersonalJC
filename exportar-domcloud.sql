-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: personaljc
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `historial`
--

DROP TABLE IF EXISTS `historial`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historial` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `tarea_id` int unsigned NOT NULL,
  `parte` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `accion` enum('hecha','aprobar','devolver','reabrir') COLLATE utf8mb4_unicode_ci NOT NULL,
  `por_tutor_id` int unsigned DEFAULT NULL,
  `por_tutelado_id` int unsigned DEFAULT NULL,
  `creado_en` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_tarea` (`tarea_id`),
  KEY `por_tutor_id` (`por_tutor_id`),
  KEY `por_tutelado_id` (`por_tutelado_id`),
  CONSTRAINT `historial_ibfk_1` FOREIGN KEY (`tarea_id`) REFERENCES `tareas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `historial_ibfk_2` FOREIGN KEY (`por_tutor_id`) REFERENCES `tutores` (`id`) ON DELETE CASCADE,
  CONSTRAINT `historial_ibfk_3` FOREIGN KEY (`por_tutelado_id`) REFERENCES `tutelados` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=73 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historial`
--

LOCK TABLES `historial` WRITE;
/*!40000 ALTER TABLE `historial` DISABLE KEYS */;
INSERT INTO `historial` VALUES (37,13,'Ejercicios 1 al 7','hecha',NULL,6,'2026-11-29 23:22:49'),(38,13,'Ejercicios 1 al 7','aprobar',8,NULL,'2026-11-30 23:22:49'),(39,13,'Ejercicios 8 al 14','hecha',NULL,6,'2026-12-01 23:22:49'),(40,13,'Ejercicios 8 al 14','aprobar',8,NULL,'2026-12-02 23:22:49'),(41,13,'Ejercicios 15 al 20','hecha',NULL,6,'2026-12-03 23:22:49'),(42,13,'Ejercicios 15 al 20','aprobar',9,NULL,'2026-12-03 23:22:49'),(43,14,'Leer las páginas 42 a 47','hecha',NULL,6,'2026-12-05 23:22:49'),(44,14,'Leer las páginas 42 a 47','aprobar',8,NULL,'2026-12-05 23:22:49'),(45,14,'Hacer el dibujo del ciclo','hecha',NULL,6,'2026-12-07 23:22:49'),(46,14,'Escribir el resumen','hecha',NULL,6,'2026-12-08 21:22:49'),(47,15,'Leer el capítulo','hecha',NULL,6,'2026-12-04 23:22:49'),(48,15,'Leer el capítulo','aprobar',8,NULL,'2026-12-04 23:22:49'),(49,15,'Escribir el resumen','hecha',NULL,6,'2026-12-05 23:22:49'),(50,15,'Escribir el resumen','devolver',8,NULL,'2026-12-07 23:22:49'),(51,16,'Conectar los sensores','hecha',NULL,6,'2026-12-06 23:22:49'),(52,16,'Conectar los sensores','aprobar',9,NULL,'2026-12-06 23:22:49'),(53,16,'Calibrar la velocidad','hecha',NULL,6,'2026-12-06 23:22:49'),(54,16,'Calibrar la velocidad','aprobar',8,NULL,'2026-12-07 23:22:49'),(55,16,'Calibrar la velocidad','reabrir',8,NULL,'2026-12-08 19:22:49'),(56,16,'Grabar video de prueba','hecha',NULL,6,'2026-12-08 22:22:49'),(57,19,'Copiar la tabla','hecha',NULL,7,'2026-12-08 18:22:49'),(58,19,'Decirla de memoria','hecha',NULL,7,'2026-12-08 22:22:49'),(59,20,'Entregar talón firmado','hecha',NULL,7,'2026-12-06 23:22:49'),(60,20,'Entregar talón firmado','devolver',8,NULL,'2026-12-07 23:22:49'),(61,22,'Practicar variante clásica','hecha',NULL,8,'2026-12-08 20:22:49'),(62,23,'Leer teoría del capítulo 2','hecha',NULL,10,'2026-12-05 23:22:49'),(63,23,'Leer teoría del capítulo 2','aprobar',9,NULL,'2026-12-05 23:22:49'),(64,23,'Resolver ejercicios 1 al 4','hecha',NULL,10,'2026-12-06 23:22:49'),(65,23,'Resolver ejercicios 1 al 4','aprobar',8,NULL,'2026-12-06 23:22:49'),(66,23,'Corregir unidades del punto 5','hecha',NULL,10,'2026-12-06 23:22:49'),(67,23,'Corregir unidades del punto 5','devolver',9,NULL,'2026-12-07 23:22:49'),(68,23,'Graficar velocidad vs. tiempo','hecha',NULL,10,'2026-12-08 22:52:49'),(69,24,'Repasar metales y no metales','hecha',NULL,10,'2026-12-05 23:22:49'),(70,24,'Repasar metales y no metales','aprobar',8,NULL,'2026-12-06 23:22:49'),(71,24,'Nombrar 10 óxidos básicos','hecha',NULL,10,'2026-12-06 23:22:49'),(72,24,'Nombrar 10 óxidos básicos','aprobar',8,NULL,'2026-12-07 23:22:49');
/*!40000 ALTER TABLE `historial` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `intentos_login`
--

DROP TABLE IF EXISTS `intentos_login`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `intentos_login` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `clave` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `intentos` int NOT NULL DEFAULT '0',
  `bloqueado_hasta` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clave` (`clave`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `intentos_login`
--

LOCK TABLES `intentos_login` WRITE;
/*!40000 ALTER TABLE `intentos_login` DISABLE KEYS */;
/*!40000 ALTER TABLE `intentos_login` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invitaciones`
--

DROP TABLE IF EXISTS `invitaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invitaciones` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `tutelado_id` int unsigned NOT NULL,
  `tutor_id` int unsigned NOT NULL COMMENT 'tutor invitado: es quien debe aceptar',
  `invitado_por` int unsigned NOT NULL,
  `tipo` enum('vinculo','responsable','relevo') COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'vinculo: ser tutor; responsable: pasar a ser el responsable; relevo: igual, y quien invita sale al aceptar',
  `creado_en` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_invitacion` (`tutelado_id`,`tutor_id`,`tipo`),
  KEY `idx_invitado` (`tutor_id`),
  KEY `idx_invitador` (`invitado_por`),
  CONSTRAINT `invitaciones_ibfk_1` FOREIGN KEY (`tutelado_id`) REFERENCES `tutelados` (`id`) ON DELETE CASCADE,
  CONSTRAINT `invitaciones_ibfk_2` FOREIGN KEY (`tutor_id`) REFERENCES `tutores` (`id`) ON DELETE CASCADE,
  CONSTRAINT `invitaciones_ibfk_3` FOREIGN KEY (`invitado_por`) REFERENCES `tutores` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invitaciones`
--

LOCK TABLES `invitaciones` WRITE;
/*!40000 ALTER TABLE `invitaciones` DISABLE KEYS */;
INSERT INTO `invitaciones` VALUES (4,9,9,8,'vinculo','2026-12-08 23:22:48'),(5,6,9,8,'responsable','2026-12-08 23:22:48'),(6,10,8,9,'relevo','2026-12-08 23:22:48');
/*!40000 ALTER TABLE `invitaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `materias`
--

DROP TABLE IF EXISTS `materias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `materias` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `tutor_id` int unsigned DEFAULT NULL COMMENT 'NULL = materia oficial de Bolivia; con id = materia extra del tutor',
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `campo` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nivel_escolar` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `color` char(7) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '#4f46e5',
  `es_base` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_materia_tutor` (`tutor_id`),
  CONSTRAINT `fk_materia_tutor` FOREIGN KEY (`tutor_id`) REFERENCES `tutores` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `materias`
--

LOCK TABLES `materias` WRITE;
/*!40000 ALTER TABLE `materias` DISABLE KEYS */;
INSERT INTO `materias` VALUES (1,NULL,'MatemÃ¡tica','Ciencia, TecnologÃ­a y ProducciÃ³n','Primaria y Secundaria','#2563eb',1),(2,NULL,'ComunicaciÃ³n y Lenguajes','Comunidad y Sociedad','Primaria y Secundaria','#dc2626',1),(3,NULL,'Lengua Originaria','Comunidad y Sociedad','Primaria y Secundaria','#b45309',1),(4,NULL,'Lengua Extranjera (InglÃ©s)','Comunidad y Sociedad','Primaria y Secundaria','#0891b2',1),(5,NULL,'Ciencias Naturales','Vida, Tierra y Territorio','Primaria','#16a34a',1),(6,NULL,'BiologÃ­a - GeografÃ­a','Vida, Tierra y Territorio','Secundaria','#059669',1),(7,NULL,'FÃ­sica','Vida, Tierra y Territorio','Secundaria','#4f46e5',1),(8,NULL,'QuÃ­mica','Vida, Tierra y Territorio','Secundaria','#7c3aed',1),(9,NULL,'Ciencias Sociales','Comunidad y Sociedad','Primaria y Secundaria','#d97706',1),(10,NULL,'Cosmovisiones, FilosofÃ­a y PsicologÃ­a','Cosmos y Pensamiento','Secundaria','#9333ea',1),(11,NULL,'Valores, Espiritualidad y Religiones','Cosmos y Pensamiento','Primaria y Secundaria','#ca8a04',1),(12,NULL,'Artes PlÃ¡sticas y Visuales','Comunidad y Sociedad','Primaria y Secundaria','#db2777',1),(13,NULL,'EducaciÃ³n Musical','Comunidad y Sociedad','Primaria y Secundaria','#e11d48',1),(14,NULL,'EducaciÃ³n FÃ­sica y Deportes','Comunidad y Sociedad','Primaria y Secundaria','#ea580c',1),(15,NULL,'TÃ©cnica TecnolÃ³gica','Ciencia, TecnologÃ­a y ProducciÃ³n','Primaria y Secundaria','#0d9488',1),(16,NULL,'ComputaciÃ³n / InformÃ¡tica','Ciencia, TecnologÃ­a y ProducciÃ³n','Primaria y Secundaria','#334155',1),(17,NULL,'Matemática','Ciencia, Tecnología y Producción','Primaria y Secundaria','#2563eb',1),(18,NULL,'Comunicación y Lenguajes','Comunidad y Sociedad','Primaria y Secundaria','#dc2626',1),(19,NULL,'Lengua Extranjera (Inglés)','Comunidad y Sociedad','Primaria y Secundaria','#0891b2',1),(20,NULL,'Biología - Geografía','Vida, Tierra y Territorio','Secundaria','#059669',1),(21,NULL,'Física','Vida, Tierra y Territorio','Secundaria','#4f46e5',1),(22,NULL,'Química','Vida, Tierra y Territorio','Secundaria','#7c3aed',1),(23,NULL,'Cosmovisiones, Filosofía y Psicología','Cosmos y Pensamiento','Secundaria','#9333ea',1),(24,NULL,'Artes Plásticas y Visuales','Comunidad y Sociedad','Primaria y Secundaria','#db2777',1),(25,NULL,'Educación Musical','Comunidad y Sociedad','Primaria y Secundaria','#e11d48',1),(26,NULL,'Educación Física y Deportes','Comunidad y Sociedad','Primaria y Secundaria','#ea580c',1),(27,NULL,'Técnica Tecnológica','Ciencia, Tecnología y Producción','Primaria y Secundaria','#0d9488',1),(28,NULL,'Computación / Informática','Ciencia, Tecnología y Producción','Primaria y Secundaria','#334155',1),(38,8,'Robótica','Materia extra','Extra / Personal','#0d9488',0),(39,8,'Aymara práctico','Materia extra','Primaria y Secundaria','#ea580c',0),(40,9,'Ajedrez escolar','Materia extra','Extra / Personal','#7c3aed',0),(41,13,'Inglés conversacional','Materia extra','Extra / Personal','#0891b2',0),(42,13,'Gimnasio y salud','Materia extra','Extra / Personal','#16a34a',0),(43,14,'Finanzas personales','Materia extra','Extra / Personal','#ca8a04',0);
/*!40000 ALTER TABLE `materias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `partes`
--

DROP TABLE IF EXISTS `partes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `partes` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `tarea_id` int unsigned NOT NULL,
  `titulo` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orden` int NOT NULL DEFAULT '0',
  `estado` enum('pendiente','hecha','aprobada') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pendiente',
  `comentario` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `devuelta` tinyint(1) NOT NULL DEFAULT '0',
  `revisada_por` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_tarea` (`tarea_id`),
  KEY `revisada_por` (`revisada_por`),
  CONSTRAINT `partes_ibfk_1` FOREIGN KEY (`tarea_id`) REFERENCES `tareas` (`id`) ON DELETE CASCADE,
  CONSTRAINT `partes_ibfk_2` FOREIGN KEY (`revisada_por`) REFERENCES `tutores` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `partes`
--

LOCK TABLES `partes` WRITE;
/*!40000 ALTER TABLE `partes` DISABLE KEYS */;
INSERT INTO `partes` VALUES (33,13,'Ejercicios 1 al 7',0,'aprobada','',0,8),(34,13,'Ejercicios 8 al 14',1,'aprobada','Excelente procedimiento en cada fracción.',0,8),(35,13,'Ejercicios 15 al 20',2,'aprobada','',0,9),(36,14,'Leer las páginas 42 a 47',0,'aprobada','',0,8),(37,14,'Hacer el dibujo del ciclo',1,'hecha','',0,NULL),(38,14,'Escribir el resumen',2,'hecha','',0,NULL),(39,14,'Pasar el informe en limpio',3,'pendiente','',0,NULL),(40,15,'Leer el capítulo',0,'aprobada','',0,8),(41,15,'Escribir el resumen',1,'pendiente','Falta contar el final. Vuelve a escribirlo en cuatro líneas.',1,8),(42,15,'Dibujar a tu personaje favorito',2,'pendiente','',0,NULL),(43,16,'Conectar los sensores',0,'aprobada','',0,9),(44,16,'Calibrar la velocidad',1,'pendiente','',1,8),(45,16,'Grabar video de prueba',2,'hecha','',0,NULL),(46,17,'Revisar útiles y colores',0,'pendiente','',0,NULL),(47,17,'Forrar el cuaderno nuevo',1,'pendiente','',0,NULL),(48,18,'Dibujar el contorno',0,'pendiente','',0,NULL),(49,18,'Colorear los países',1,'pendiente','',0,NULL),(50,18,'Escribir las capitales',2,'pendiente','',0,NULL),(51,19,'Copiar la tabla',0,'hecha','',0,NULL),(52,19,'Decirla de memoria',1,'hecha','',0,NULL),(53,20,'Entregar talón firmado',0,'pendiente','Falta la firma al pie de la hoja.',1,8),(54,21,'Escribir el primer párrafo',0,'pendiente','',0,NULL),(55,21,'Escribir el segundo párrafo',1,'pendiente','',0,NULL),(56,22,'Practicar variante clásica',0,'hecha','',0,NULL),(57,22,'Resolver 5 problemas de mate',1,'pendiente','',0,NULL),(58,23,'Leer teoría del capítulo 2',0,'aprobada','',0,9),(59,23,'Resolver ejercicios 1 al 4',1,'aprobada','',0,8),(60,23,'Graficar velocidad vs. tiempo',2,'hecha','',0,NULL),(61,23,'Corregir unidades del punto 5',3,'pendiente','Convierte km/h a m/s antes de dividir.',1,9),(62,23,'Redactar conclusiones',4,'pendiente','',0,NULL),(63,24,'Repasar metales y no metales',0,'aprobada','',0,8),(64,24,'Nombrar 10 óxidos básicos',1,'aprobada','',0,8);
/*!40000 ALTER TABLE `partes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_partes`
--

DROP TABLE IF EXISTS `personal_partes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_partes` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `tarea_id` int unsigned NOT NULL,
  `titulo` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `orden` int NOT NULL DEFAULT '0',
  `estado` enum('pendiente','completada') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pendiente',
  `completada_en` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_personal_tarea` (`tarea_id`),
  CONSTRAINT `personal_partes_ibfk_1` FOREIGN KEY (`tarea_id`) REFERENCES `personal_tareas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_partes`
--

LOCK TABLES `personal_partes` WRITE;
/*!40000 ALTER TABLE `personal_partes` DISABLE KEYS */;
INSERT INTO `personal_partes` VALUES (15,7,'Repasar el vocabulario',0,'completada','2026-12-06 23:22:49'),(16,7,'Hacer los ejercicios',1,'completada','2026-12-07 23:22:49'),(17,7,'Practicar la conversación',2,'pendiente',NULL),(18,8,'Hacer la lista',0,'pendiente',NULL),(19,8,'Ir a la librería',1,'pendiente',NULL),(20,9,'Escuchar el diálogo',0,'completada','2026-12-08 20:22:49'),(21,9,'Grabar respuestas',1,'pendiente',NULL),(22,10,'Estiramiento de espalda',0,'pendiente',NULL),(23,10,'Caminata de 30 minutos',1,'pendiente',NULL),(24,10,'Hidratación diaria',2,'pendiente',NULL),(25,11,'Listar 20 verbos',0,'completada','2026-12-02 23:22:49'),(26,11,'Escribir ejemplos',1,'completada','2026-12-03 23:22:49'),(27,12,'Registrar ingresos',0,'completada','2026-12-07 23:22:49'),(28,12,'Revisar gastos fijos',1,'pendiente',NULL);
/*!40000 ALTER TABLE `personal_partes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_tareas`
--

DROP TABLE IF EXISTS `personal_tareas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_tareas` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `persona_id` int unsigned NOT NULL COMMENT 'cuenta (tutores.id) dueÃ±a de la tarea',
  `materia_id` int unsigned DEFAULT NULL,
  `titulo` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` text COLLATE utf8mb4_unicode_ci,
  `fecha_limite` date DEFAULT NULL COMMENT 'opcional',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_personal_url` (`url`),
  KEY `idx_persona` (`persona_id`),
  KEY `idx_personal_materia` (`materia_id`),
  CONSTRAINT `personal_tareas_ibfk_1` FOREIGN KEY (`persona_id`) REFERENCES `tutores` (`id`) ON DELETE CASCADE,
  CONSTRAINT `personal_tareas_ibfk_2` FOREIGN KEY (`materia_id`) REFERENCES `materias` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_tareas`
--

LOCK TABLES `personal_tareas` WRITE;
/*!40000 ALTER TABLE `personal_tareas` DISABLE KEYS */;
INSERT INTO `personal_tareas` VALUES (7,'0c55d613b3fe00bfe7a79b94c1498d2a',13,19,'Preparar el examen de inglés','Examen del viernes: unidades 5 y 6.','2026-12-12'),(8,'82ab8d91ae7a3c875ddb600c256836c7',13,NULL,'Comprar materiales para el taller','Antes de que empiece el taller.','2026-12-07'),(9,'3ba790871dc3a1d52d811bc9f45b2fdb',13,41,'Sesión de speaking 30 min','Practicar preguntas frecuentes con audio.','2026-12-08'),(10,'7e20529f56a3fa4f94a9cfd12285edc6',13,42,'Rutina semanal de movilidad','',NULL),(11,'96f896cd7968f02b089e96140f9ff045',13,41,'Resumen de phrasal verbs','Tarjetas de repaso terminadas.','2026-12-03'),(12,'6e148043f654165b1c26a294e661316d',14,43,'Presupuesto mensual de casa','Tarea privada de Bruno para probar aislamiento en nivel Personal.','2026-12-10');
/*!40000 ALTER TABLE `personal_tareas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tareas`
--

DROP TABLE IF EXISTS `tareas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tareas` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tutelado_id` int unsigned NOT NULL,
  `materia_id` int unsigned DEFAULT NULL,
  `creada_por` int unsigned NOT NULL,
  `titulo` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` text COLLATE utf8mb4_unicode_ci,
  `fecha_limite` date DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_url` (`url`),
  KEY `idx_tutelado` (`tutelado_id`),
  KEY `idx_tarea_materia` (`materia_id`),
  KEY `creada_por` (`creada_por`),
  CONSTRAINT `tareas_ibfk_1` FOREIGN KEY (`tutelado_id`) REFERENCES `tutelados` (`id`) ON DELETE CASCADE,
  CONSTRAINT `tareas_ibfk_2` FOREIGN KEY (`materia_id`) REFERENCES `materias` (`id`) ON DELETE SET NULL,
  CONSTRAINT `tareas_ibfk_3` FOREIGN KEY (`creada_por`) REFERENCES `tutores` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tareas`
--

LOCK TABLES `tareas` WRITE;
/*!40000 ALTER TABLE `tareas` DISABLE KEYS */;
INSERT INTO `tareas` VALUES (13,'e8605c3825723a612a6a2c5c68db68a1',6,17,8,'Fracciones: ejercicios 1 al 20','Resuelve los ejercicios del cuaderno y revisa tus resultados con la calculadora.','2026-12-04'),(14,'6f6c1018a75fd04b0ab298fff6df36de',6,5,8,'Informe de ciencias: el ciclo del agua','Un informe de una hoja con dibujo. Usa el libro, páginas 42 a 47.','2026-12-11'),(15,'5c4d146ee95c5ddc70bfe68a36076348',6,18,8,'Lectura: capítulo 5 de «El principito»','Lee el capítulo y cuenta con tus palabras qué pasa.','2026-12-06'),(16,'670cd8af5ebe71f7b5a711265a6ebfaa',6,38,8,'Armado del seguidor de línea','Revisa el sensor infrarrojo antes de la prueba final.','2026-12-08'),(17,'1e78d6e6416dcb4c0b02625da766be42',6,NULL,9,'Ordenar el escritorio y mochila','Actividad general sin materia ni fecha límite.',NULL),(18,'553cd1410a0086f3200263e5609eaea8',7,9,8,'Mapa de América del Sur','Colorea los países y escribe sus capitales.','2026-12-15'),(19,'6844f75ce55a5ddd241e38701d9b68b5',7,17,8,'Tabla del 7','Aprende la tabla y repásala en voz alta.','2026-12-09'),(20,'e95216a9e5f12a594a1b239ef3fed091',7,NULL,8,'Firmar la nota de excursión','','2026-12-07'),(21,'247b93c9af2da3b5e014c3f359ce9629',8,18,9,'Ensayo: mi animal favorito','Dos párrafos: cómo es y por qué te gusta.','2026-12-13'),(22,'20b0869410aa0630050a412ae6ee7ca3',8,40,9,'Apertura italiana: 3 variantes','Practica las jugadas iniciales en el tablero.','2026-12-10'),(23,'583e896d224317710a028df8b4f6d564',10,21,9,'Movimiento rectilíneo uniforme','Resuelve la guía de cinemática con gráficos de posición vs. tiempo.','2026-12-12'),(24,'17d324c784afd60070c867c742ce6763',10,22,8,'Tabla de valencias y óxidos','','2026-12-14');
/*!40000 ALTER TABLE `tareas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tutelado_materias`
--

DROP TABLE IF EXISTS `tutelado_materias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutelado_materias` (
  `tutelado_id` int unsigned NOT NULL,
  `materia_id` int unsigned NOT NULL,
  PRIMARY KEY (`tutelado_id`,`materia_id`),
  KEY `idx_tm_materia` (`materia_id`),
  CONSTRAINT `fk_tm_materia` FOREIGN KEY (`materia_id`) REFERENCES `materias` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tm_tutelado` FOREIGN KEY (`tutelado_id`) REFERENCES `tutelados` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutelado_materias`
--

LOCK TABLES `tutelado_materias` WRITE;
/*!40000 ALTER TABLE `tutelado_materias` DISABLE KEYS */;
INSERT INTO `tutelado_materias` VALUES (6,5),(7,9),(6,17),(7,17),(6,18),(8,18),(10,20),(10,21),(10,22),(7,27),(6,38),(10,39),(8,40);
/*!40000 ALTER TABLE `tutelado_materias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tutelados`
--

DROP TABLE IF EXISTS `tutelados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutelados` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alias` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `curso` varchar(60) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `creado_por` int unsigned DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tutelado_alias` (`alias`),
  KEY `fk_tutelado_creador` (`creado_por`),
  CONSTRAINT `fk_tutelado_creador` FOREIGN KEY (`creado_por`) REFERENCES `tutores` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutelados`
--

LOCK TABLES `tutelados` WRITE;
/*!40000 ALTER TABLE `tutelados` DISABLE KEYS */;
INSERT INTO `tutelados` VALUES (6,'Lucía Pérez','LuciaDemo','5.º primaria','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',8),(7,'Pedro Quispe','PedroDemo','4.º primaria','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',8),(8,'Sofía Condori','SofiaDemo','6.º primaria','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',9),(9,'Mateo Flores','MateoDemo','3.º primaria','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',8),(10,'Elena Vargas','ElenaDemo','2.º secundaria','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',9);
/*!40000 ALTER TABLE `tutelados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tutores`
--

DROP TABLE IF EXISTS `tutores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutores` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `token_expira` int unsigned DEFAULT NULL,
  `confirmado` tinyint(1) NOT NULL DEFAULT '0',
  `nivel` enum('tutoria','personal') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'tutoria',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tutor_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutores`
--

LOCK TABLES `tutores` WRITE;
/*!40000 ALTER TABLE `tutores` DISABLE KEYS */;
INSERT INTO `tutores` VALUES (8,'Ana Torres','ana@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',NULL,NULL,1,'tutoria'),(9,'Beto Rojas','beto@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',NULL,NULL,1,'tutoria'),(10,'Diego Mamani','diego@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',NULL,NULL,1,'tutoria'),(11,'Noelia Paredes','pendiente@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y','demo_confirmar_token_1234567890ab',NULL,0,'tutoria'),(12,'Marco Mendoza','recuperar@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y','demo_recuperar_token_1234567890ab',1796775768,1,'tutoria'),(13,'Carla Vega','carla@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',NULL,NULL,1,'personal'),(14,'Bruno Salazar','bruno@demo.test','$2y$12$BmzEAX9w50/.195qO8KCLeZXpMi04Gcv/bBtl8Gg0Nx0X6BWJHL3y',NULL,NULL,1,'personal');
/*!40000 ALTER TABLE `tutores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vinculos`
--

DROP TABLE IF EXISTS `vinculos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vinculos` (
  `tutor_id` int unsigned NOT NULL,
  `tutelado_id` int unsigned NOT NULL,
  PRIMARY KEY (`tutor_id`,`tutelado_id`),
  KEY `tutelado_id` (`tutelado_id`),
  CONSTRAINT `vinculos_ibfk_1` FOREIGN KEY (`tutor_id`) REFERENCES `tutores` (`id`) ON DELETE CASCADE,
  CONSTRAINT `vinculos_ibfk_2` FOREIGN KEY (`tutelado_id`) REFERENCES `tutelados` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vinculos`
--

LOCK TABLES `vinculos` WRITE;
/*!40000 ALTER TABLE `vinculos` DISABLE KEYS */;
INSERT INTO `vinculos` VALUES (8,6),(9,6),(8,7),(9,8),(8,9),(8,10),(9,10);
/*!40000 ALTER TABLE `vinculos` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-08 23:22:59
