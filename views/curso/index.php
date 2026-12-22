<?php include_once __DIR__ . '/../templates/header-panel.php' ?>

<div class="contenedor-md curso" id="curso">
    <div class="tarjeta curso-resumen">
        <p class="curso-stats" id="curso-stats" aria-live="polite"></p>
        <div class="curso-barra" id="curso-barra" role="progressbar" aria-label="Progreso del curso" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <i id="curso-relleno"></i>
        </div>
        <div class="curso-herramientas">
            <div class="chips-filtro" role="group" aria-label="Vista de las clases">
                <button type="button" class="chip-f" data-vista="lista">Lista</button>
                <button type="button" class="chip-f" data-vista="compacta">Compacta</button>
            </div>
            <div class="chips-filtro" role="group" aria-label="Filtrar por entendimiento">
                <button type="button" class="chip-f activo" data-filtro="0">Todas</button>
                <button type="button" class="chip-f" data-filtro="1">🔴 No entendí <span data-cuenta="1">0</span></button>
                <button type="button" class="chip-f" data-filtro="2">🟡 Más o menos <span data-cuenta="2">0</span></button>
                <button type="button" class="chip-f" data-filtro="3">🟢 Entendido <span data-cuenta="3">0</span></button>
                <button type="button" class="chip-f" data-filtro="4">⭐ Me servirá <span data-cuenta="4">0</span></button>
            </div>
            <button type="button" class="btn-link peligro" id="curso-reiniciar">Reiniciar</button>
        </div>
    </div>

    <div id="curso-app"></div>
    <div id="curso-tip" role="tooltip" hidden></div>
</div>

<?php
$script = vite_script('src/js/curso.js');
include_once __DIR__ . '/../templates/footer-panel.php';
