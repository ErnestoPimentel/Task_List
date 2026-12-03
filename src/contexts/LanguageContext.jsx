import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
    es: {
        appName: 'TaskFlow',
        dashboard: 'Panel principal',
        tasks: 'Mis tareas',
        scheduled: 'Programadas',
        shared: 'Compartidas',
        settings: 'Configuración',
        profile: 'Mi perfil',
        logout: 'Cerrar sesión',
        login: 'Iniciar sesión',
        welcome: 'Bienvenido a TaskFlow',
        overview: 'Resumen de tus tareas',
        totalTasks: 'Total de tareas',
        completedTasks: 'Completadas',
        pendingTasks: 'Pendientes',
        highPriority: 'Prioridad alta',
        recentTasks: 'Tareas recientes',
        createTask: 'Crear tarea',
        editTask: 'Editar tarea',
        deleteTask: 'Eliminar tarea',
        completeTask: 'Completar tarea',
        title: 'Título',
        description: 'Descripción',
        priority: 'Prioridad',
        dueDate: 'Fecha y hora',
        save: 'Guardar',
        cancel: 'Cancelar',
        delete: 'Eliminar',
        search: 'Buscar',
        searchTasks: 'Busca por título o descripción',
        filterByStatus: 'Filtrar por estado',
        allStatuses: 'Todos los estados',
        filterByPriority: 'Filtrar por prioridad',
        allPriorities: 'Todas las prioridades',
        noMatchingTasks: 'No se encontraron tareas',
        adjustFilters: 'Prueba cambiar la búsqueda o los filtros.',
        clearFilters: 'Limpiar filtros',
        loading: 'Cargando...',
        noTasks: 'No hay tareas disponibles.',
        language: 'Idioma',
        spanish: 'Español',
        english: 'Inglés',
        appearance: 'Apariencia',
        notifications: 'Notificaciones',
        lightTheme: 'Claro',
        darkTheme: 'Oscuro',
        systemTheme: 'Sistema',
        requiredTitle: 'El título es obligatorio.',
        overdue: 'Vencida',
        upcoming: 'Próxima',
        today: 'Hoy',
        allTasks: 'Todas las tareas',
        completed: 'Completada',
        pending: 'Pendiente',
        progress: 'Progreso',
        markAllRead: 'Marcar todas como leídas',
        noNotifications: 'No tienes notificaciones.',
        toggleMenu: 'Mostrar u ocultar menú',
        pendingDescription: 'Tareas por completar',
        urgentPending: 'Pendientes urgentes',
        taskStatusOverview: 'Estado general de tus tareas',
        latestCreatedTasks: 'Últimas tareas creadas',
        viewAll: 'Ver todas',
        high: 'Alta',
        medium: 'Media',
        low: 'Baja',
        planning: 'Planificación',
        scheduledDescription: 'Organiza tus pendientes por fecha y hora.',
        manageTasks: 'Administrar tareas',
        scheduledPendingTasks: 'Tareas pendientes programadas.',
        loadingScheduledTasks: 'Cargando tareas programadas...',
        markAsRead: 'Marcar como leída',
        noScheduledTasks: 'No hay tareas programadas.',
        noScheduledTasksDescription: 'Las tareas pendientes con fecha y hora aparecerán aquí.',
        noDescription: 'Sin descripción',
        taskTitlePlaceholder: 'Escribe el nombre de la tarea.',
        taskDescriptionPlaceholder: 'Describe la tarea.',
        optionalField: 'Este campo es opcional',
        saveChanges: 'Guardar cambios',
        loadingTasks: 'Cargando tareas...',
        noTasksDescription: 'Crea tu primera tarea para comenzar.',
        confirmDeleteTask: '¿Deseas eliminar esta tarea?',
        view: 'Ver',
        taskDetails: 'Detalle de tarea',
        status: 'Estado',
        createdAt: 'Creada',
        noTaskDescription: 'Esta tarea no tiene descripción.',
        backToTasks: 'Volver a tareas',
        taskNotFound: 'Tarea no encontrada.',
        requestedTaskDoesNotExist: 'La tarea solicitada no existe.',
        backToTaskList: 'Volver a la lista de tareas',
        sortBy: 'Ordenar por',
        sortDueDate: 'Fecha programada',
        sortRecentlyCreated: 'Creación más reciente',
        sortByPriority: 'Prioridad alta primero',
        saving: 'Guardando...',
        saveTaskError: 'No se pudo guardar la tarea. Inténtalo de nuevo.',
    },

    en: {
        appName: 'TaskFlow',
        dashboard: 'Dashboard',
        tasks: 'My Tasks',
        scheduled: 'Scheduled',
        shared: 'Shared',
        settings: 'Settings',
        profile: 'My Profile',
        logout: 'Log out',
        login: 'Log in',
        welcome: 'Welcome to TaskFlow',
        overview: 'Your task overview',
        totalTasks: 'Total Tasks',
        completedTasks: 'Completed',
        pendingTasks: 'Pending',
        highPriority: 'High Priority',
        recentTasks: 'Recent Tasks',
        createTask: 'Create Task',
        editTask: 'Edit Task',
        deleteTask: 'Delete Task',
        completeTask: 'Complete Task',
        title: 'Title',
        description: 'Description',
        priority: 'Priority',
        dueDate: 'Date and time',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        search: 'Search',
        searchTasks: 'Search by title or description',
        filterByStatus: 'Filter by status',
        allStatuses: 'All statuses',
        filterByPriority: 'Filter by priority',
        allPriorities: 'All priorities',
        noMatchingTasks: 'No tasks found',
        adjustFilters: 'Try changing the search or filters.',
        clearFilters: 'Clear filters',
        loading: 'Loading...',
        noTasks: 'No tasks available.',
        language: 'Language',
        spanish: 'Spanish',
        english: 'English',
        appearance: 'Appearance',
        notifications: 'Notifications',
        lightTheme: 'Light',
        darkTheme: 'Dark',
        systemTheme: 'System',
        requiredTitle: 'The title is required.',
        overdue: 'Overdue',
        upcoming: 'Upcoming',
        today: 'Today',
        allTasks: 'All Tasks',
        completed: 'Completed',
        pending: 'Pending',
        progress: 'Progress',
        markAllRead: 'Mark all as read',
        noNotifications: 'You have no notifications.',
        toggleMenu: 'Show or hide menu',
        pendingDescription: 'Tasks to complete',
        urgentPending: 'Urgent pending tasks',
        taskStatusOverview: 'Overall status of your tasks',
        latestCreatedTasks: 'Latest tasks created',
        viewAll: 'View all',
        high: 'High',
        medium: 'Medium',
        low: 'Low',
        planning: 'Planning',
        scheduledDescription: 'Organize your pending tasks by date and time.',
        manageTasks: 'Manage tasks',
        scheduledPendingTasks: 'Scheduled pending tasks.',
        loadingScheduledTasks: 'Loading scheduled tasks...',
        markAsRead: 'Mark as read',
        noScheduledTasks: 'No scheduled tasks.',
        noScheduledTasksDescription: 'Pending tasks with a date and time will appear here.',
        noDescription: 'No description',
        taskTitlePlaceholder: 'Enter the task name.',
        taskDescriptionPlaceholder: 'Describe the task.',
        optionalField: 'This field is optional',
        saveChanges: 'Save changes',
        loadingTasks: 'Loading tasks...',
        noTasksDescription: 'Create your first task to get started.',
        confirmDeleteTask: 'Do you want to delete this task?',
        view: 'View',
        taskDetails: 'Task details',
        status: 'Status',
        createdAt: 'Created',
        noTaskDescription: 'This task has no description.',
        backToTasks: 'Back to tasks',
        taskNotFound: 'Task not found.',
        requestedTaskDoesNotExist: 'The requested task does not exist.',
        backToTaskList: 'Back to task list',
        sortBy: 'Sort by',
        sortDueDate: 'Due date',
        sortRecentlyCreated: 'Recently created',
        sortByPriority: 'Highest priority first',
        saving: 'Saving...',
        saveTaskError: 'The task could not be saved. Please try again.',
    }
};

function getInitialLanguage() {
    try {
        const savedLanguage = localStorage.getItem('taskflow.language');

        return savedLanguage === 'en' ? 'en' : 'es';
    } catch {
        return 'es';
    }
}

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        try {
            localStorage.setItem('taskflow.language', language);
        } catch {
            // La aplicación sigue funcionando aunque el navegador no permita guardar preferencias.
        }

        document.documentElement.lang = language;
    }, [language]);

    function changeLanguage(newLanguage) {
        if (newLanguage === 'es' || newLanguage === 'en') {
            setLanguage(newLanguage);
        }
    }

    function t(key) {
        return translations[language][key] ?? translations.es[key] ?? key;
    }

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage debe utilizarse dentro de LanguageProvider.');
    }

    return context;
}