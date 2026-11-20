import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

function ScheduledTaskList({tasks}){
    const { language, t } = useLanguage();
    const dateLocale = language === 'es' ? 'es-MX' : 'en-US';
    const scheduledTasks = [...tasks]
        .filter((task) => task.dueDate && !task.completed)
        .sort(
            (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        );

    const getPriorityLabel = (priority) => {
        const priorities = {
            high: 'high',
            medium: 'medium',
            low: 'low',
        };
        return t(priorities[priority] || 'low')
    };


    if(scheduledTasks.length === 0){
        return(
            <div className='task-empty-state'>
                <div className='task-empty-icon'>
                    ◷
                </div>
                <h3>
                    {t('noScheduledTasks')}
                </h3>
                <p>
                    {t('noScheduledTasksDescription')}
                </p>
            </div>
        );
    }

    return(
        <div className='scheduled-task-list'>
            {scheduledTasks.map((task) => {
                const dueDate = new Date(task.dueDate);
                const isOverdue = dueDate.getTime() < Date.now();

                return(
                    <article className='scheduled-task-item' key={task.id}>
                        <div className='scheduled-task-date'>
                            <span>
                                {dueDate.toLocaleDateString(dateLocale, {
                                    day: '2-digit',
                                    month: 'short'
                                })}
                            </span>
                            <strong>
                                {
                                    dueDate.toLocaleTimeString(dateLocale, {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })
                                }
                            </strong>
                        </div>

                        <div className='scheduled-task-content'>
                            <Link to={`/tareas/${task.id}`}>
                                {task.title}
                            </Link>
                            <p>
                                {task.description || t('noDescription')}
                            </p>
                            <span className={
                                isOverdue ? 'scheduled-task-status overdue' : 'scheduled-task-status'
                            }>
                                {isOverdue ? t('overdue') : t('pending')}
                            </span>
                        </div>
                        <span className={`task-priority priority-${task.priority}`}>
                            {
                                getPriorityLabel(task.priority)
                            }
                        </span>
                    </article>
                );
            })}
        </div>
    );
}

export default ScheduledTaskList;