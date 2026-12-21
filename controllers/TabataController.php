<?php

namespace Controllers;

use MVC\Router;

/**
 * Retos de ejercicio por días.
 * El avance se guarda en curso_progreso (curso = clave del reto, clase = día) con la API de /api/curso,
 * por cuenta, para verse igual en cualquier navegador.
 */
class TabataController
{
    // GET /tabata, /gap, /reto3... (ver includes/retos.php)
    public static function index(Router $router)
    {
        $clave = trim((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
        $retos = require __DIR__ . '/../includes/retos.php';
        if (!isset($retos[$clave])) {
            header('Location: /');
            exit;
        }
        self::mostrar($router, $clave, $retos[$clave]);
    }

    /** Página de un reto: $clave es su archivo en includes/ y su nombre en curso_progreso. */
    private static function mostrar(Router $router, string $clave, string $titulo): void
    {
        isAuth();
        if (($_SESSION['rol'] ?? '') === 'tutelado') {
            header('Location: /mis-tareas');
            exit;
        }

        // Las genera docker/duraciones-tabata.py; sin ese archivo no se muestran
        $archivo = __DIR__ . '/../includes/tabata-duraciones.php';
        // Los genera docker/titulos-retos.py; sin ese archivo los días se muestran solo con su número
        $archivoTitulos = __DIR__ . '/../includes/retos-titulos.php';

        $router->render('tabata/index', [
            'titulo' => $titulo,
            'clave' => $clave,
            'retos' => require __DIR__ . '/../includes/retos.php',
            'semana' => require __DIR__ . '/../includes/semana.php',
            'reto' => require __DIR__ . "/../includes/{$clave}.php",
            'duraciones' => is_file($archivo) ? require $archivo : [],
            'titulos' => is_file($archivoTitulos) ? require $archivoTitulos : [],
        ]);
    }
}
