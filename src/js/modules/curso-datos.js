// Contenido del curso de Laravel (CashTrackr): secciones y clases.
// Cada clase es [numero, titulo, duracion 'm:ss']. Para cambiar de curso, edita solo este archivo.
export const CURSO_CLAVE = 'cashtrackr';

export const CURSO_SECCIONES = [
  {
    nombre: "Introducción al Curso - Demostración del Proyecto que vamos a construir",
    clases: [
      [1, "El Proyecto que vamos a Construir: CashTrackr", "7:15"],
      [2, "Demo de Funciones de Inteligencia Artificial y Suscripciones de nuestro proyecto", "9:18"],
    ],
  },
  {
    nombre: "Introducción: ¿Qué es Laravel?",
    clases: [
      [3, "¿Qué es Laravel?", "1:49"],
    ],
  },
  {
    nombre: "Instalando las Herramientas Necesarias - Laravel, Composer, PHP y Node - Windows",
    clases: [
      [4, "Instalando PHP", "7:40"],
      [5, "Instalando Composer", "1:46"],
      [6, "Instalando Laravel Installer", "1:11"],
      [7, "Instalando Node.js y NPM", "2:28"],
    ],
  },
  {
    nombre: "Instalando las Herramientas Necesarias - Laravel, Composer, PHP y Node - Mac",
    clases: [
      [8, "Instalando Composer, PHP y Laravel", "1:45"],
      [9, "Instalando Node.js", "1:34"],
    ],
  },
  {
    nombre: "Programación Orientada a Objetos - Introducción para Laravel",
    clases: [
      [10, "Primeros Pasos", "2:02"],
      [11, "¿Qué es la Programación Orientada a Objetos? y que problemas soluciona", "3:23"],
      [12, "De variables sueltas a Classes y Objetos", "6:34"],
      [13, "Creando nuestro primer método", "5:26"],
      [14, "Constructores - Crear Objetos Correctamente", "6:39"],
      [15, "Constructor Property Promotion", "2:02"],
      [16, "Protegiendo nuestros objetos con Modificadores de Acceso", "7:18"],
      [17, "Composición de Objetos", "7:26"],
      [18, "Mejorando nuestro Carrito de Compras", "8:19"],
      [19, "Métodos Estáticos en PHP", "5:17"],
      [20, "Organizando Classes con Namespaces", "6:51"],
      [21, "Autoload de Composer para facilitar Namespaces y resolver Classes", "5:35"],
      [22, "Separando Responsabilidades de Nuestras Classes", "3:05"],
      [23, "Inyección de Dependencias en PHP", "8:01"],
      [24, "Herencia en POO", "10:03"],
      [25, "Recapitulando lo aprendido", "6:56"],
    ],
  },
  {
    nombre: "Creando el Proyecto y Primeros Pasos",
    clases: [
      [26, "Creando el Proyecto en Windows", "4:10"],
      [27, "Creando el Proyecto en Mac", "3:49"],
      [28, "Conectando a una base de datos de Neon Database", "5:36"],
      [29, "Recorrido por los archivos de Laravel", "6:15"],
      [30, "Routing en Laravel", "5:13"],
    ],
  },
  {
    nombre: "Primeros pasos con la Autenticación y Registro de Usuarios",
    clases: [
      [31, "Agregando las Rutas de Registro y Login", "5:03"],
      [32, "Extensiones de VSCode para Laravel", "7:46"],
      [33, "Ajustando el diseño de nuestras vistas de Registro y Login", "4:09"],
      [34, "Cambiando el Nombre de la App y <title> para mejorar el SEO", "4:40"],
      [35, "Agregando el Header", "3:44"],
      [36, "Agregando Enlaces en el Header para Login y Registro", "5:52"],
    ],
  },
  {
    nombre: "Introducción a Model View Controller - MVC en Laravel",
    clases: [
      [37, "¿Qué es Model View Controller?", "4:49"],
      [38, "Introducción a Artisan el CLI de Laravel", "6:00"],
      [39, "¿Qué son los Controllers? Y creando nuestro primer Controller", "3:46"],
      [40, "Moviendo nuestras rutas de Closure a Controller", "2:42"],
      [41, "Creando el Controller para Login", "1:45"],
    ],
  },
  {
    nombre: "Registro de Usuarios",
    clases: [
      [42, "Creando el Método Store para enviar los datos del Controller", "3:20"],
      [43, "Como recuperar los datos ingresados en el formulario", "2:21"],
      [44, "Añadir Validación al Formulario", "4:10"],
      [45, "Mostrar mensajes de error de las validaciones", "2:42"],
      [46, "Controllers ligeros con FormRequest", "4:18"],
      [47, "Agregando Reglas y Mensajes de Validación", "3:09"],
      [48, "Agregar Reglas para Passwords seguros", "5:49"],
      [49, "Eloquent ORM e Insertando el Primer Usuario", "4:52"],
      [50, "Evitar Registros Duplicados de Usuarios", "3:23"],
      [51, "Mantener los valores de los Inputs si la validación falla", "2:08"],
    ],
  },
  {
    nombre: "Verificación de Cuentas",
    clases: [
      [52, "Verificación de Cuentas: Primeros pasos con Mailtrap y habilitar en el Modelo", "3:48"],
      [53, "Creando el Método para enviar el email de verificación", "4:10"],
      [54, "Enviando un Email con el Token de Verificación", "7:55"],
      [55, "Creando la URI para Verificar la Cuenta del Usuario", "5:28"],
      [56, "Creando una Vista que le diga al usuario que tiene que verificar su cuenta", "4:40"],
      [57, "Permitiendo a usuarios verificados acceder al Dashboard", "4:01"],
      [58, "Mostrando el mensaje que la cuenta se verificó correctamente", "2:58"],
    ],
  },
  {
    nombre: "Autenticación/Login de Usuarios",
    clases: [
      [59, "Creando el Request y método de Store en el Controller", "2:43"],
      [60, "Agregando los mensajes de Validación", "4:24"],
      [61, "Revisar si una cuenta existe", "3:00"],
      [62, "Revisar el Password del Usuario", "2:57"],
      [63, "Crear un Componente re-utilizable para los errores de validación", "6:39"],
      [64, "Crear un Componente re-utilizable para las sesiones", "8:18"],
      [65, "Autenticar al Usuario hacia el Dashboard", "4:28"],
      [66, "Prevenir el acceso al Dashboard si el usuario no verificó su cuenta", "7:13"],
      [67, "Mostrar / Ocultar enlaces de Autenticación y Registro si el usuario ya está autenticado", "2:20"],
    ],
  },
  {
    nombre: "Testing - Añadiendo Testing con Pest al Registro de Usuarios",
    clases: [
      [68, "¿Qué es el Testing?", "3:59"],
      [69, "Creando y ejecutando nuestro primer test", "6:56"],
      [70, "Testing al Registrar un Usuario", "6:33"],
      [71, "Testing al Formulario de Registro", "3:19"],
      [72, "Prevenir usuarios duplicados y Factories", "5:08"],
      [73, "Testing al Envio de Email después de que un usuario se registra", "3:06"],
      [74, "Testing a la verificación de Usuarios", "5:32"],
      [75, "Testing al Acceso al Dashboard", "2:54"],
    ],
  },
  {
    nombre: "Testing - Añadiendo Testing con Pest al Login o Autenticación de Usuarios",
    clases: [
      [76, "Creando el Archivo de Test de Login y primer Prueba", "1:30"],
      [77, "Permitir el acceso al dashboard a usuarios verificados", "3:03"],
      [78, "Testing cuando las credenciales de Autenticación son incorrectas", "3:03"],
      [79, "Testing a Evitar que usuarios no verificados accedan al Dashboard", "4:33"],
      [80, "Testing Cuando un usuario no existe", "3:52"],
    ],
  },
  {
    nombre: "Dashboard de Administración - Primeros Pasos",
    clases: [
      [81, "Creando Layout de Dashboard", "2:50"],
      [82, "Creando un Dropdown para usuarios autenticados", "3:12"],
      [83, "Cerrar la Sesión del Usuario desde el Dropdown", "3:03"],
    ],
  },
  {
    nombre: "Presupuestos en CashTrackr - Primeros Pasos",
    clases: [
      [84, "Presupuestos en CashTrackr", "1:31"],
      [85, "¿Qué son las Migraciones? y creando la migración de Presupuesto", "3:18"],
      [86, "Creando Modelo de Presupuesto", "2:21"],
      [87, "Creando Controller de Presupuestos", "2:06"],
      [88, "Creando Resource Controller para Presupuestos", "3:01"],
      [89, "Definiendo la estructura de la base de datos y aplicando la migración", "5:50"],
      [90, "Enlazando el método index con el dashboard", "2:17"],
    ],
  },
  {
    nombre: "Crear Presupuestos",
    clases: [
      [91, "Creando la Vista y formulario para Crear Presupuestos", "5:10"],
      [92, "Agrupar Rutas y Atributos de Middleware", "3:29"],
      [93, "Validando el Formulario y el método store", "5:42"],
      [94, "Recuperar los Datos ingresados en el Formulario y asignarlos al Usuario", "6:34"],
      [95, "Atributo Fillable en el Modelo y Creando Primeros Presupuestos", "3:19"],
      [96, "Relaciones en Eloquent", "4:47"],
      [97, "Relacionando Usuarios y Presupuestos", "2:17"],
      [98, "Mejorando el Código para Crear Presupuestos del Usuario", "2:27"],
    ],
  },
  {
    nombre: "Mostrar Presupuestos",
    clases: [
      [99, "Obtener los Presupuestos del usuario", "6:14"],
      [100, "Primeros pasos mostrando los Presupuestos del Usuario", "3:17"],
      [101, "Mostrando si un Proyecto es General o Proyecto", "5:43"],
      [102, "Creando un Dropdown Menú para Presupuestos", "1:46"],
    ],
  },
  {
    nombre: "Editar Presupuestos",
    clases: [
      [103, "Creando la URI de editar y Route Model Binding en Laravel", "3:32"],
      [104, "Pasando el Presupuesto al Formulario y llenando los campos en automático", "9:37"],
      [105, "Tipos de Request en Laravel", "5:08"],
      [106, "Re-utilzando la Validación de Creación en Actualización y Actualizando Presupuestos", "5:20"],
      [107, "Agregando el enlace de Editar en el Dropdown", "3:26"],
      [108, "Evitar que otros usuarios editen presupuestos con Policies", "7:06"],
    ],
  },
  {
    nombre: "Eliminar Presupuestos",
    clases: [
      [109, "Primeros pasos con la eliminación de Presupuestos - Creando Modal", "6:06"],
      [110, "Eliminando Presupuestos con Soft Delete y aplicando Policy", "2:55"],
    ],
  },
  {
    nombre: "Testing a Presupuestos - Listado de Presupuestos",
    clases: [
      [111, "Creando el Archivo y Primer Test", "4:17"],
      [112, "Test para mostrar solo presupuestos del usuario autenticado", "6:13"],
    ],
  },
  {
    nombre: "Testing a Presupuestos - Creación de Presupuestos",
    clases: [
      [113, "Creando el Archivo y Escribiendo el test para validación", "4:14"],
      [114, "Test para la creación de presupuesto y asignarlo al usuario", "3:23"],
      [115, "Test para redirección después de crear el presupuesto", "2:36"],
      [116, "Test que valida que usuarios no verificados no puedan crear presupuestos", "3:07"],
      [117, "Test para validar los tipos de Presupuestos", "2:28"],
    ],
  },
  {
    nombre: "Testing a Presupuestos - Editar Presupuestos",
    clases: [
      [118, "Creando el primer test y probar que solo el propietario pueda editar", "4:26"],
      [119, "Test para Evitar que un usuario no autenticado pueda editar test", "3:03"],
      [120, "Probando que el usuario que no hizo el presupuesto no pueda editarlo", "4:01"],
      [121, "Probando que se actualice el presupuesto", "5:39"],
      [122, "Probando cuando se envia el formulario vacio", "2:48"],
      [123, "Validar datos ingresados al editar un formulario", "1:50"],
      [124, "Evitar que usuarios no autenticados puedan enviar un update al controller", "1:28"],
      [125, "Evitar que el usuario que no hizo el presupuesto envie un update al controller", "3:15"],
    ],
  },
  {
    nombre: "Testing a Presupuestos - Eliminar Presupuestos",
    clases: [
      [126, "Creando el archivo de Test para eliminar presupuestos", "3:22"],
      [127, "Probando que usuarios no autenticados no puedan borrar presupuestos", "3:21"],
      [128, "Probando que otros usuarios no borren presupuestos de alguien más", "3:06"],
    ],
  },
  {
    nombre: "Introducción a Inertia",
    clases: [
      [129, "¿Qué es Inertia?", "2:31"],
      [130, "Configurando Inertia", "2:58"],
      [131, "Finalizando la Configuración de Inertia", "6:24"],
    ],
  },
  {
    nombre: "Mostrar Presupuestos con Inertia, React y TypeScript",
    clases: [
      [132, "Mostrando la página de Show para Presupuestos", "4:13"],
      [133, "Pasar Valores de Laravel a React por Inertia", "3:20"],
      [134, "Agregando TypeScript para Tipado fuerte y mejor Experiencia de Desarrollo", "4:43"],
      [135, "Primeros pasos con la página de Presupuesto", "2:54"],
      [136, "Mostrando Componentes de Cantidades", "7:24"],
      [137, "Protegiendo la URI de Presupuesto", "1:52"],
    ],
  },
  {
    nombre: "Gastos en CashTrackr - Primeros Pasos",
    clases: [
      [138, "La Funcionalidad de Gastos y Creando Modelo, Controller y Migración", "3:32"],
      [139, "Aplicando la Migración de Gastos", "2:33"],
      [140, "Aplicando Relaciones entre el Modelo de Gastos y Presupuestos", "3:01"],
      [141, "Agregando un Modal para Gastos", "2:06"],
      [142, "Agregando Zustand para un estado global de Ocultar / Mostrar el Modal", "5:49"],
      [143, "Creando las funciones para abrir o cerrar el modal", "4:40"],
    ],
  },
  {
    nombre: "Crear Gastos en los Presupuestos",
    clases: [
      [144, "Agregando el formulario de Gasto al Modal", "2:30"],
      [145, "Colocar el Budget al cargar el modal", "3:47"],
      [146, "Pasando las Categorías al Componente", "5:26"],
      [147, "Mostrando las Categorías si el presupuesto es general", "6:21"],
      [148, "el Hook de useForm para formularios en Inertia", "4:18"],
      [149, "Recuperar los datos ingresados por el usuario y el evento submit", "1:50"],
      [150, "Configurando Ziggy JS para rutas de Laravel en JavaScript", "5:06"],
      [151, "Enviando la petición hacia el Controller", "7:09"],
      [152, "Mostrar los errores de validación", "4:53"],
      [153, "Finalizando el código del store para almacenar gastos", "4:23"],
      [154, "Leyendo el objeto de Flash para toast", "5:22"],
      [155, "Almacenando Gastos, redirección. mensaje toast", "7:48"],
    ],
  },
  {
    nombre: "Mostrar los Gastos del Presupuesto",
    clases: [
      [156, "Obtener los gastos del presupuesto actual", "5:25"],
      [157, "Mostrando los gastos del Presupuesto", "7:28"],
      [158, "Obteniendo la Categoría del Gasto", "6:43"],
      [159, "Mostrando la categoría del gasto y color", "3:29"],
      [160, "Cambiando la Fuente del Proyecto", "1:56"],
    ],
  },
  {
    nombre: "Gráfica de Progreso de Gasto",
    clases: [
      [161, "Mostrando y personalizando la Gráfica", "4:09"],
      [162, "Mostrando el progreso de porcentaje gastado", "6:01"],
      [163, "Actualizar el Progreso al mostrar el Presupuesto", "2:57"],
    ],
  },
  {
    nombre: "Actualizar Gastos del Presupuesto",
    clases: [
      [164, "Agregando un Dropdown menú a los gastos para las acciones de editar y eliminar", "1:34"],
      [165, "Colocando el gasto a editar en el store de Zustand", "4:39"],
      [166, "Detectar si estamos editando un gasto", "4:35"],
      [167, "Llenar la información del Gasto en el Formulario", "1:43"],
      [168, "Comunicar el Formulario de editar con el Controller", "4:13"],
      [169, "Aplicando el Request de Gastos para Validar", "1:55"],
      [170, "Actualizando el Gasto", "1:11"],
    ],
  },
  {
    nombre: "Eliminar Gastos del Presupuesto",
    clases: [
      [171, "Creando el Modal para eliminar", "3:49"],
      [172, "Comunicando el modal con el controller", "4:41"],
      [173, "Eliminando el gasto", "2:23"],
    ],
  },
  {
    nombre: "Seguridad a los Gastos: Agregando Policies",
    clases: [
      [174, "Aplicando Policy que permita solo al dueño del presupuesto crear gastos", "4:37"],
      [175, "Policy para la Actualización y Eliminación de gastos", "3:15"],
      [176, "Ajustando redirecciones para Crear y Editar Presupuestos", "6:14"],
    ],
  },
  {
    nombre: "Testing para la Creación de Gastos",
    clases: [
      [177, "Creando el Test, factory y primeros pasos", "6:05"],
      [178, "Test para evitar que usuarios no autenticados puedan crear gastos", "2:48"],
      [179, "Test para evitar que alguien agregue gastos a presupuestos de otros", "2:57"],
      [180, "Testing para la validación de formularios de gastos", "4:59"],
    ],
  },
  {
    nombre: "Testing para Actualizar Gastos",
    clases: [
      [181, "Creando el Test y Primeros pasos", "4:06"],
      [182, "Test para evitar que usuarios no autenticados puedan crear gastos", "3:11"],
      [183, "Test para evitar que usuarios quieran editar gastos que no son de ellos", "4:46"],
    ],
  },
  {
    nombre: "Testing para Eliminar Gastos",
    clases: [
      [184, "Creando el Archivo y Primeros Pasos", "3:05"],
      [185, "Evitar que usuarios no autenticados eliminen gastos", "4:03"],
    ],
  },
  {
    nombre: "Agregando Inteligencia Artificial a este Proyecto - Chatbot de Presupuestos",
    clases: [
      [186, "Creando el Componente para el Agente", "2:08"],
      [187, "¿Qué es Laravel AI SDK? e instalación", "5:10"],
      [188, "¿Qué es React AI SDK? e Instalación", "2:41"],
      [189, "Conectando React AI SDK con Laravel", "5:34"],
      [190, "Obteniendo el Prompt del Usuario", "4:27"],
      [191, "Creando el Agente de Presupuestos en Laravel AI SDK", "7:57"],
      [192, "Agregando Instrucciones al Agente", "4:19"],
      [193, "¿Qué son los Tools? y creando el Tool de Budget", "7:30"],
      [194, "Seleccionando Modelos LLM para interactuar", "6:56"],
      [195, "Mostrando los mensajes entre el Modelo y el Usuario", "5:14"],
      [196, "Mejorando la interfaz del Chat", "5:29"],
      [197, "Creando un Tool para Agregar Gastos", "8:26"],
      [198, "Mostrando el Toast al añadir el gasto", "4:06"],
    ],
  },
  {
    nombre: "Añadiendo Escaner de Tickets con Inteligencia Artificial para registrar gastos",
    clases: [
      [199, "Primeros pasos creando el Input para los Tickets", "3:51"],
      [200, "Creando el FormData para enviar el ticket", "4:29"],
      [201, "Creando el controller para leer el Ticket", "4:31"],
      [202, "Creando el Agente para Extraer los datos de los Tickets de Compra", "7:37"],
      [203, "Seleccionando un modelo con Vision Language y obteniendo la información", "7:48"],
      [204, "Creando los Gastos a partir del Ticket", "7:39"],
      [205, "Deshabilitando Inputs mientras el Modelo genera respuesta", "4:28"],
      [206, "Deshabilitar Inputs mientras el modelo escanea el Ticket", "4:49"],
    ],
  },
  {
    nombre: "Añadir Suscripciones al SaaS con Cashier",
    clases: [
      [207, "¿Qué es Laravel Cashier?", "2:15"],
      [208, "Instalando y Configurando Laravel Cashier", "1:48"],
      [209, "Agregando API Keys de Stripe y creando Plan Mensual", "5:07"],
      [210, "Creando el plan Anual", "2:17"],
      [211, "Creando un Middleware de Suscripción y detectando si el usuario tiene un plan", "6:15"],
      [212, "Mostrando la tabla de Precios si el Usuario no está suscrito", "3:40"],
      [213, "Agregando la funcionalidad de Suscripciones", "9:10"],
      [214, "Creando el Webhook de Stripe", "3:43"],
      [215, "Realizando la Primer Suscripción", "4:25"],
      [216, "Creando página de Planes y detectando el plan del usuario", "8:21"],
      [217, "Moviendo el código hacia un Controller", "5:24"],
    ],
  },
  {
    nombre: "Administrar Suscripciones",
    clases: [
      [218, "Creando y Protegiendo la Página de Suscripciones", "4:47"],
      [219, "Detectando el Plan del Usuario", "8:36"],
      [220, "Mostrando al Usuario cuando será el proximo cobro", "8:37"],
      [221, "Mostrando componentes para Mejorar o Bajar la Suscripción", "8:42"],
    ],
  },
  {
    nombre: "Suscripciones - Permitirle al Usuario hacer Swap de Plan Mensual a Anual",
    clases: [
      [222, "Enviando la petición hacia el Controller", "5:31"],
      [223, "Finalizando el Código del Swap", "10:20"],
    ],
  },
  {
    nombre: "Suscripciones - Permitirle al Usuario Cancelar",
    clases: [
      [224, "Creando el Componente y Petición hacía el Controller", "5:20"],
      [225, "Cancelando la Suscripción del Usuario", "2:10"],
    ],
  },
  {
    nombre: "Suscripciones - Reanudar una suscripción cancelada",
    clases: [
      [226, "Reanudando una suscripción cancelada", "7:53"],
      [227, "Creando un Layout de Inertia para Evitar duplicar código y dependencias", "9:15"],
    ],
  },
  {
    nombre: "Ajustes del Usuario - Cambiar Password, Email o Nombre",
    clases: [
      [228, "Creando Controllers, Requests y Rutas", "5:38"],
      [229, "Creando y Llenando el Formulario para Actualizar Perfil", "6:50"],
      [230, "Actualizando la Información del Usuario", "2:45"],
      [231, "Creando el Formulario para Cambiar el Password", "5:50"],
      [232, "Actualizando el Password del usuario", "5:48"],
    ],
  },
  {
    nombre: "Añadiendo la Funcionalidad de Olvide Mi Password",
    clases: [
      [233, "Creando la Ruta, Vista, Controller y Request", "5:32"],
      [234, "Enviando Email para Resetear el Password", "5:59"],
      [235, "Validando Token y formulario para nuevo password", "6:36"],
      [236, "Reseteando el Password", "5:01"],
    ],
  },
  {
    nombre: "Creando la página principal de nuestro SaaS",
    clases: [
      [237, "Creando el Landing page para nuestro SaaS", "2:57"],
    ],
  },
  {
    nombre: "Deployment en Laravel Cloud",
    clases: [
      [238, "Deployment en Laravel Cloud", "15:00"],
    ],
  },
];
