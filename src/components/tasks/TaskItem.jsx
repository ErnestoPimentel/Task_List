import { useTasks } from '../../contexts/TaskContext';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

function TaskItem({task, onEdit}){
    const {
        toggleTask,
        deleteTask
    } = useTasks();
    const { language, t } = useLanguage();

    const priorityLabels = {
        low: t('low'),
        medium: t('medium'),
        high: t('high')
    };

    const dueDate = task.dueDate? new Date(task.dueDate) : null;

    const hasValidDueDate = dueDate && !Number.isNaN(dueDate.getTime());

    const formattedDueDate = hasValidDueDate ? new Intl.DateTimeFormat(
        language === 'en' ? 'en-US' : 'es-MX',
        {
            dateStyle: 'medium',
            timeStyle: 'short'
        }
    ).format(dueDate) : '';

    const isOverdue = hasValidDueDate && task.completed && dueDate.getTime() < Date.now();

    const handleDelete = async() => {
        const confirmed = window.confirm(`${t('confirmDeleteTask')} ${task.title}?`);

        if(!confirmed){
            return;
        }

        await deleteTask(task.id);
    }

    return(
        <article className={`task-item ${task.completed ? 'task-item-completed' : ''}`}>
            <div className='task-check'>
                <input type='checkbox' checked={task.completed} onChange={() => toggleTask(task)} aria-label={`${t('completeTask')} ${task.title}`} />
            </div>

            <div className='task-content'>
                <h3>
                    {task.title}
                </h3>
                {task.description && (
                    <p>{task.description}</p>
                )}
                <div className='task-meta'>
                    <span className={`task-priority priority-${task.priority}`}>
                        {priorityLabels[task.priority] || t('medium')}
                    </span>
                    {hasValidDueDate && (
                        <span className={isOverdue ? 'text-danger':'text-secondary'} aria-label={`${t('dueDate')} : ${formattedDueDate}${isOverdue ? `, ${t('overdue')}` : ''}`}>
                            <span aria-hidden="true">
                                ◷
                            </span>{' '}
                            <time dateTime={dueDate.toISOString()}>
                                {formattedDueDate}
                            </time>
                            {isOverdue && (
                                <span className='badge text-bg-danger ms-2'>
                                    {t('overdue')}
                                </span>
                            )}
                        </span>
                    )}
                </div>
            </div>

            <div className='task-actions'>
                <Link to={`/tareas/${task.id}`} className='btn btn-sm btn-light'>
                    {t('view')}
                </Link>

                <button type='button' className='btn btn-sm btn-light' onClick={() => onEdit(task)}>
                    {t('editTask')}
                </button>

                <button type='button' className='btn btn-sm btn-outline-danger' onClick={handleDelete}>
                    {t('deleteTask')}
                </button>
            </div>

        </article>
    );
}

export default TaskItem;