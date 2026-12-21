<?php
namespace Model;

/** Clases vistas de un curso (seguimiento en /curso), por cuenta. Una fila por clase. */
class CursoProgreso extends ActiveRecord
{
    protected static $tabla = 'curso_progreso';
    protected static $columnasDB = ['id', 'persona_id', 'curso', 'clase'];

    public $id, $persona_id, $curso, $clase;

    /** @return int[] números de clase vistos, ordenados */
    public static function clasesDe(int $persona, string $curso): array
    {
        $curso = self::$db->escape_string($curso);
        $r = self::$db->query("SELECT clase FROM curso_progreso WHERE persona_id = {$persona} AND curso = '{$curso}' ORDER BY clase");
        $salida = [];
        while ($fila = $r->fetch_assoc()) {
            $salida[] = (int) $fila['clase'];
        }
        $r->free();
        return $salida;
    }

    /** Última clase marcada (la más reciente por fecha de marcado), o 0 si no hay ninguna. */
    public static function ultimaDe(int $persona, string $curso): int
    {
        $curso = self::$db->escape_string($curso);
        $r = self::$db->query("SELECT clase FROM curso_progreso WHERE persona_id = {$persona} AND curso = '{$curso}' ORDER BY creado_en DESC, id DESC LIMIT 1");
        $fila = $r ? $r->fetch_assoc() : null;
        if ($r) {
            $r->free();
        }
        return $fila ? (int) $fila['clase'] : 0;
    }

    public static function marcar(int $persona, string $curso, int $clase, bool $vista): bool
    {
        $curso = self::$db->escape_string($curso);
        $sql = $vista
            ? "INSERT IGNORE INTO curso_progreso (persona_id, curso, clase) VALUES ({$persona}, '{$curso}', {$clase})"
            : "DELETE FROM curso_progreso WHERE persona_id = {$persona} AND curso = '{$curso}' AND clase = {$clase}";
        return (bool) self::$db->query($sql);
    }

    /** Une varias clases al progreso existente (sirve para subir lo que había en el navegador). */
    public static function agregar(int $persona, string $curso, array $clases): bool
    {
        if (!$clases) {
            return true;
        }
        $curso = self::$db->escape_string($curso);
        $valores = array_map(fn($c) => "({$persona}, '{$curso}', " . (int) $c . ")", $clases);
        return (bool) self::$db->query('INSERT IGNORE INTO curso_progreso (persona_id, curso, clase) VALUES ' . implode(', ', $valores));
    }

    public static function reiniciar(int $persona, string $curso): bool
    {
        $curso = self::$db->escape_string($curso);
        return (bool) self::$db->query("DELETE FROM curso_progreso WHERE persona_id = {$persona} AND curso = '{$curso}'");
    }
}
