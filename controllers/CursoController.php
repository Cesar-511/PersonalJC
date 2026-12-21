<?php

namespace Controllers;

use Model\CursoProgreso;
use MVC\Router;

/**
 * Seguimiento del curso de Laravel (CashTrackr).
 * El progreso (clases vistas) se guarda en la base de datos (curso_progreso), por cuenta,
 * para verse igual en todos los dispositivos.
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

    /** Clave del curso recibida: solo minúsculas, números, guion y guion bajo. */
    private static function cursoValido(string $curso): string
    {
        if (!preg_match('/^[a-z0-9_-]{1,50}$/', $curso)) {
            responderJson(['tipo' => 'error', 'mensaje' => 'Curso no válido.'], 400);
        }
        return $curso;
    }

    private static function claseValida(mixed $v): int
    {
        if (!is_string($v) && !is_int($v)) {
            return 0;
        }
        $v = (string) $v;
        return (ctype_digit($v) && (int) $v >= 1 && (int) $v <= 1000) ? (int) $v : 0;
    }

    /** Solo tutor y personal; el tutelado no usa esta página. */
    private static function exigirCuentaDeCurso(): void
    {
        if (!isset($_SESSION['login']) || ($_SESSION['rol'] ?? '') === 'tutelado') {
            responderJson(['tipo' => 'error', 'mensaje' => 'Acceso denegado.'], 403);
        }
    }

    // GET /api/curso/progreso?curso=
    public static function progreso()
    {
        self::exigirCuentaDeCurso();
        $curso = self::cursoValido(is_string($_GET['curso'] ?? null) ? $_GET['curso'] : '');
        $persona = (int) $_SESSION['id'];
        responderJson([
            'clases' => CursoProgreso::clasesDe($persona, $curso),
            'ultima' => CursoProgreso::ultimaDe($persona, $curso),
        ]);
    }

    // POST /api/curso/clase   curso, clase, vista (1|0)
    public static function clase()
    {
        self::exigirCuentaDeCurso();
        verificarCsrf(true);
        $curso = self::cursoValido(is_string($_POST['curso'] ?? null) ? $_POST['curso'] : '');
        $clase = self::claseValida($_POST['clase'] ?? '');
        if (!$clase) {
            responderJson(['tipo' => 'error', 'mensaje' => 'Clase no válida.'], 400);
        }
        if (!CursoProgreso::marcar((int) $_SESSION['id'], $curso, $clase, ($_POST['vista'] ?? '') === '1')) {
            responderJson(['tipo' => 'error', 'mensaje' => 'No se pudo guardar.'], 500);
        }
        responderJson(['tipo' => 'exito']);
    }

    // POST /api/curso/importar   curso, clases[]  (une lo que había en el navegador; no borra nada)
    public static function importar()
    {
        self::exigirCuentaDeCurso();
        verificarCsrf(true);
        $curso = self::cursoValido(is_string($_POST['curso'] ?? null) ? $_POST['curso'] : '');
        $lista = is_array($_POST['clases'] ?? null) ? $_POST['clases'] : [];
        $clases = array_values(array_unique(array_filter(array_map([self::class, 'claseValida'], $lista))));
        if (!CursoProgreso::agregar((int) $_SESSION['id'], $curso, $clases)) {
            responderJson(['tipo' => 'error', 'mensaje' => 'No se pudo guardar.'], 500);
        }
        responderJson(['tipo' => 'exito', 'clases' => CursoProgreso::clasesDe((int) $_SESSION['id'], $curso)]);
    }

    // POST /api/curso/reiniciar   curso
    public static function reiniciar()
    {
        self::exigirCuentaDeCurso();
        verificarCsrf(true);
        $curso = self::cursoValido(is_string($_POST['curso'] ?? null) ? $_POST['curso'] : '');
        if (!CursoProgreso::reiniciar((int) $_SESSION['id'], $curso)) {
            responderJson(['tipo' => 'error', 'mensaje' => 'No se pudo reiniciar.'], 500);
        }
        responderJson(['tipo' => 'exito']);
    }
}
