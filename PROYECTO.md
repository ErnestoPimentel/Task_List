# TaskFlow

## Descripción

Aplicación web en desarrollo para gestionar tareas personales. Incluye acceso de usuario, navegación protegida y una interfaz para crear y organizar tareas. La persistencia actual se realiza en el navegador; no hay una API ni colaboración entre usuarios conectada.

## Tecnologías

- React 19 y JavaScript moderno
- Vite
- React Router
- Bootstrap 5 y CSS
- LocalStorage para la persistencia local

## Estructura

```text
src/
├── components/
│   ├── auth/          # Protección de rutas
│   ├── navigation/    # Cabecera y navegación lateral
│   ├── notifications/ # Campana y panel de notificaciones
│   ├── settings/      # Selector de idioma
│   └── tasks/         # Formulario, lista, elemento, detalle y lista de programadas
├── contexts/          # Estado global de idioma, autenticación, tareas y notificaciones
├── layouts/           # Estructura principal de páginas
├── pages/             # Login, dashboard y páginas de la aplicación
├── services/          # Operaciones de autenticación, tareas y notificaciones
├── store/             # Persistencia en LocalStorage
├── App.jsx            # Rutas
└── main.jsx           # Punto de entrada
```

## Funcionalidades disponibles

- Inicio y cierre de sesión con persistencia de sesión en LocalStorage.
- Interfaz en español e inglés, con selector de idioma en Configuración.
- Preferencia de idioma guardada en LocalStorage y atributo de idioma del documento actualizado.
- Protección de las rutas principales.
- Creación de tareas con título, descripción y prioridad.
- Captura opcional de fecha y hora programadas desde el formulario de tareas.
- Edición de los datos de la tarea, incluida su fecha y hora programadas.
- Búsqueda de tareas por título o descripción.
- Filtros combinables por estado y prioridad.
- Orden de la lista por fecha programada, fecha de creación o prioridad.
- Validación del título obligatorio con mensaje en el idioma seleccionado.
- Cambio del estado de una tarea entre pendiente y completada.
- Eliminación de tareas.
- Persistencia local de tareas.
- Vista de tareas programadas con contador de pendientes, orden por fecha de vencimiento e indicador para tareas vencidas.
- Campana de notificaciones con contador de avisos sin leer y panel desplegable.
- Avisos para tareas pendientes vencidas o que vencerán dentro de las próximas 24 horas; el estado de lectura se conserva en LocalStorage.
- Actualización periódica de los avisos cada minuto y acceso al detalle de la tarea desde cada notificación.
- Dashboard calculado a partir de las tareas: total, completadas, pendientes y pendientes de prioridad alta.
- Porcentaje de avance y lista de hasta cinco tareas recientes en el dashboard.
- Rutas y vistas para dashboard, lista de tareas, detalle, tareas programadas, tareas compartidas y configuración.

## Internacionalización

- Traducciones en español e inglés administradas por `LanguageContext`.
- Cambio de idioma desde Configuración y persistencia de la selección en LocalStorage.
- Textos traducidos en navegación, cabecera, dashboard, lista y formulario de tareas, detalle, tareas programadas, notificaciones y selector de idioma.
- Etiquetas traducidas para acciones, indicadores, prioridades y estados de tarea.


## Alcance y estado

La autenticación es de demostración: utiliza un usuario definido en el código y no valida credenciales con un servidor. Las tareas se guardan localmente en el mismo navegador y no se sincronizan entre dispositivos o usuarios.

La lista permite buscar por título o descripción, combinar filtros de estado y prioridad, y ordenar las tareas por fecha programada, creación o prioridad. El formulario valida que el título no esté vacío y permite definir o modificar título, descripción, prioridad y fecha/hora opcional. El detalle y el dashboard presentan información de las tareas guardadas; la vista programada resume pendientes con fecha e identifica vencidas. Las notificaciones se calculan a partir de tareas locales y se actualizan mientras la aplicación está abierta. Configuración permite cambiar el idioma. Algunas pantallas, como el inicio de sesión, los encabezados de tareas y configuración, aún contienen textos fijos; la vista de tareas compartidas sigue siendo inicial.

## Ejecución

```bash
npm install
npm run dev
```

Comandos disponibles:

- `npm run build` — genera la versión de producción.
- `npm run lint` — ejecuta ESLint.
- `npm run preview` — sirve localmente la versión compilada.

## Próximos pasos

- Validar el flujo de edición y la carga/reflejo de tareas en la interfaz.
- Revisar el ciclo de vida de las notificaciones al completar o eliminar tareas y al limpiar los datos locales.
- Implementar tareas compartidas y completar la traducción de las pantallas que aún muestran textos fijos.
- Sustituir la autenticación de demostración por un servicio real si el proyecto requiere cuentas de usuario.
