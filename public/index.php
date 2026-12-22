<?php

require_once __DIR__ . '/../includes/app.php';


use Controllers\LoginController;
use Controllers\MateriaController;
use Controllers\TutorController;
use Controllers\AlumnoController;
use Controllers\PerfilController;
use Controllers\TareaController;
use Controllers\ParteController;
use Controllers\PersonalController;
use Controllers\CursoController;
use Controllers\TabataController;
use MVC\Router;

$router = new Router();

// Acceso
$router->get('/', [LoginController::class, 'login']);
$router->post('/', [LoginController::class, 'login']);
$router->get('/logout', [LoginController::class, 'logout']);

// Crear cuenta (tutores)
$router->get('/crear', [LoginController::class, 'crear']);
$router->post('/crear', [LoginController::class, 'crear']);

// Olvidé mi password
$router->get('/olvide', [LoginController::class, 'olvide']);
$router->post('/olvide', [LoginController::class, 'olvide']);

// Nuevo password
$router->get('/reestablecer', [LoginController::class, 'reestablecer']);
$router->post('/reestablecer', [LoginController::class, 'reestablecer']);

// Confirmar cuenta
$router->get('/mensaje', [LoginController::class, 'mensaje']);
$router->get('/confirmar', [LoginController::class, 'confirmar']);

// Zona del tutor
$router->get('/dashboard', [TutorController::class, 'index']);
$router->get('/crear-tarea', [TutorController::class, 'crear_tarea']);
$router->get('/tutelados', [TutorController::class, 'tutelados']);
$router->get('/materias', [MateriaController::class, 'index']);

// Zona del tutelado
$router->get('/mis-tareas', [AlumnoController::class, 'index']);

// Zona personal (nivel Personal)
$router->get('/personal', [PersonalController::class, 'index']);
$router->get('/personal/nueva', [PersonalController::class, 'nueva']);

// Seguimiento del curso de Laravel (tutor y personal)
$router->get('/curso', [CursoController::class, 'index']);
$router->get('/api/curso/progreso', [CursoController::class, 'progreso']);
$router->post('/api/curso/clase', [CursoController::class, 'clase']);
$router->post('/api/curso/importar', [CursoController::class, 'importar']);
$router->post('/api/curso/reiniciar', [CursoController::class, 'reiniciar']);

// Reto Tabata (tutor y personal); el avance usa /api/curso/* con curso=tabata
foreach (array_keys(require __DIR__ . '/../includes/retos.php') as $reto) {
    $router->get("/{$reto}", [TabataController::class, 'index']);
}

// Perfil (todos los roles)
$router->get('/perfil', [PerfilController::class, 'perfil']);
$router->post('/perfil', [PerfilController::class, 'perfil']);
$router->get('/cambiar-password', [PerfilController::class, 'cambiar_password']);
$router->post('/cambiar-password', [PerfilController::class, 'cambiar_password']);

// API de tareas
$router->get('/api/tareas', [TareaController::class, 'index']);
$router->post('/api/tarea', [TareaController::class, 'crear']);
$router->post('/api/tarea/actualizar', [TareaController::class, 'actualizar']);
$router->post('/api/tarea/eliminar', [TareaController::class, 'eliminar']);
$router->post('/api/tarea/duplicar', [TareaController::class, 'duplicar']);
$router->get('/api/historial', [TareaController::class, 'historial']);

// API del nivel Personal
$router->get('/api/personal/tareas', [PersonalController::class, 'tareas']);
$router->post('/api/personal/tarea', [PersonalController::class, 'crear']);
$router->post('/api/personal/tarea/eliminar', [PersonalController::class, 'eliminar']);
$router->post('/api/personal/tarea/completar', [PersonalController::class, 'completar_tarea']);
$router->post('/api/personal/parte', [PersonalController::class, 'marcar_parte']);

// API de partes
$router->post('/api/parte/hecha', [ParteController::class, 'marcar_hecha']);
$router->post('/api/parte/cancelar', [ParteController::class, 'cancelar_hecha']);
$router->post('/api/parte/revisar', [ParteController::class, 'revisar']);
$router->post('/api/tarea/hechas', [ParteController::class, 'marcar_todas_hechas']);
$router->post('/api/tarea/completar', [ParteController::class, 'completar_tarea']);

// API de tutelados y vínculos
$router->post('/api/tutelado', [TutorController::class, 'crear_tutelado']);
$router->post('/api/tutelado/password', [TutorController::class, 'reset_password']);
$router->post('/api/tutelado/materias', [TutorController::class, 'actualizar_materias_tutelado']);
$router->post('/api/tutelado/materia/quitar', [TutorController::class, 'quitar_materia_tutelado']);
$router->post('/api/vinculo', [TutorController::class, 'vincular']);
$router->post('/api/vinculo/eliminar', [TutorController::class, 'desvincular']);
$router->post('/api/vinculo/responsable', [TutorController::class, 'proponer_responsable']);
$router->post('/api/tutelado/eliminar', [TutorController::class, 'eliminar_tutelado']);
$router->post('/api/invitacion/responder', [TutorController::class, 'responder_invitacion']);
$router->post('/api/invitacion/cancelar', [TutorController::class, 'cancelar_invitacion']);

// API de materias
$router->get('/api/materias', [MateriaController::class, 'listar']);
$router->post('/api/materia', [MateriaController::class, 'crear']);
$router->post('/api/materia/actualizar', [MateriaController::class, 'actualizar']);
$router->post('/api/materia/eliminar', [MateriaController::class, 'eliminar']);

// Tutor y personal: al abrir la página, y en la primera carga de cada día, se va al reto que toca hoy
$ruta = strtok($_SERVER['REQUEST_URI'], '?');
if (
    isset($_SESSION['login']) && ($_SESSION['rol'] ?? '') !== 'tutelado'
    && $_SERVER['REQUEST_METHOD'] === 'GET' && isset($router->getRoutes[$ruta])
    && !str_starts_with($ruta, '/api/') && $ruta !== '/logout'
) {
    $hoy = (new DateTime('now', new DateTimeZone('America/La_Paz')))->format('Y-m-d');
    $primeraDelDia = ($_SESSION['dia_inicio'] ?? '') !== $hoy;
    $_SESSION['dia_inicio'] = $hoy;
    if ($ruta === '/' || ($primeraDelDia && $ruta !== rutaRetoHoy())) {
        header('Location: ' . rutaRetoHoy());
        exit;
    }
}

// Comprueba y valida las rutas, que existan y les asigna las funciones del Controlador
$router->comprobarRutas();
