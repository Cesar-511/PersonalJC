<?php include_once __DIR__ . '/../templates/header-panel.php' ?>

<?php
$enlace = fn(string $id, int $pos) => "https://www.youtube.com/watch?v={$id}&list={$reto['lista']}&index={$pos}";
// Texto del día: el nombre propio del reto (ej. Zeus) o, si no tiene, el título del video en YouTube
$etiqueta = fn(int $dia, string $id, string $nombre) => "Día {$dia}" . (($texto = $nombre ?: ($titulos[$id] ?? '')) !== '' ? " · {$texto}" : '');
?>

<div class="contenedor-md tabata" id="tabata" data-curso="<?= s($clave) ?>">
    <nav class="tabata-semana" aria-label="Horario semanal">
        <?php foreach ([1 => 'Lun', 2 => 'Mar', 3 => 'Mié', 4 => 'Jue', 5 => 'Vie', 6 => 'Sáb', 0 => 'Dom'] as $numero => $corto): ?>
            <?php if (isset($semana[$numero], $retos[$semana[$numero]])): ?>
                <a href="/<?= s($semana[$numero]) ?>?dia=<?= $numero ?>" data-semana="<?= $numero ?>">
                    <b><?= $corto ?></b> <?= s(str_replace('Reto ', '', $retos[$semana[$numero]])) ?>
                </a>
            <?php endif; ?>
        <?php endforeach; ?>
        <?php if (isset($retos['tabata'])): ?>
            <a class="libre<?= $clave === 'tabata' ? ' activo' : '' ?>" href="/tabata"<?= $clave === 'tabata' ? ' aria-current="page"' : '' ?>>
                <b>⏱ Tabata</b>
            </a>
        <?php endif; ?>
        <?php if (isset($retos['salsa'])): ?>
            <a class="libre<?= $clave === 'salsa' ? ' activo' : '' ?>" href="/salsa"<?= $clave === 'salsa' ? ' aria-current="page"' : '' ?>>
                <b>💃 Salsa</b>
            </a>
        <?php endif; ?>
    </nav>

    <div class="tarjeta tabata-resumen">
        <p id="tabata-stats" aria-live="polite">Cargando tu avance…</p>
        <progress id="tabata-barra" max="<?= count($reto['dias']) ?>" value="0" aria-label="Avance del reto"></progress>
        <button type="button" class="btn-link peligro" id="tabata-reiniciar" disabled>Reiniciar</button>
    </div>

    <?php
    // Tabata usa imágenes propias (con franjas negras); los demás retos, las de YouTube
    $local = $clave === 'tabata';
    $miniatura = fn(string $id) => $local ? "/img/tabata/{$id}.jpg" : "https://i.ytimg.com/vi/{$id}/mqdefault.jpg";
    ?>

    <ol class="tabata-dias<?= $local ? ' recorte' : '' ?>">
        <?php foreach ($reto['dias'] as $dia => [$id, $nombre]): ?>
            <li class="tabata-dia" data-dia="<?= $dia ?>">
                <a data-video="<?= s($id) ?>" data-titulo="<?= s($etiqueta($dia, $id, $nombre)) ?>" href="<?= s($enlace($id, $dia)) ?>" target="_blank" rel="noopener noreferrer" aria-label="Ver video del día <?= $dia ?>">
                    <img src="<?= s($miniatura($id)) ?>" alt="" width="640" height="360" loading="lazy">
                    <?php if (isset($duraciones[$id])): ?>
                        <span class="tabata-dur"><?= s($duraciones[$id]) ?></span>
                    <?php endif; ?>
                </a>
                <label>
                    <input type="checkbox" value="<?= $dia ?>" disabled>
                    <span><?= s($etiqueta($dia, $id, $nombre)) ?></span>
                </label>
            </li>
        <?php endforeach; ?>
    </ol>

    <?php if (isset($reto['extra'])): ?>
        <h3>Extra: rutina para después de la ducha</h3>
        <a class="tabata-extra" data-video="<?= s($reto['extra']) ?>" data-titulo="Rutina para después de la ducha" href="<?= s($enlace($reto['extra'], count($reto['dias']) + 1)) ?>" target="_blank" rel="noopener noreferrer">
            <img src="/img/tabata/<?= s($reto['extra']) ?>.jpg" alt="Ver rutina Tabata para después de la ducha" width="640" height="360" loading="lazy">
            <?php if (isset($duraciones[$reto['extra']])): ?>
                <span class="tabata-dur"><?= s($duraciones[$reto['extra']]) ?></span>
            <?php endif; ?>
        </a>
    <?php endif; ?>

    <dialog class="tabata-video" id="tabata-video" aria-labelledby="tabata-video-titulo">
        <div class="tabata-video-cab">
            <h3 id="tabata-video-titulo"></h3>
            <button type="button" class="btn-link" data-cerrar>Cerrar</button>
        </div>
        <div class="tabata-video-marco"></div>
        <a class="tabata-video-youtube" target="_blank" rel="noopener noreferrer">¿No se reproduce? Ábrelo en YouTube</a>
    </dialog>
</div>

<?php
$script = vite_script('src/js/tabata.js');
include_once __DIR__ . '/../templates/footer-panel.php';
