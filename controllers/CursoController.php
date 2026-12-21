<?php

namespace Controllers;

use MVC\Router;

/**
 * Seguimiento del curso de Laravel (CashTrackr).
 * Solo muestra la página; el progreso se guarda en el navegador (localStorage), sin base de datos.
 */
class CursoController
{
    // GET /curso
    public static function index(Router $router)
    {
        isAuth();
        if (($_SESSION['rol'] ?? '') === 'tutelado') {
            header('Location: /mis-tareas');
            exit;
        }

        $router->render('curso/index', [
            'titulo' => 'Curso Laravel',
        ]);
    }
}
