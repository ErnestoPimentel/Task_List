import {Link} from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext'

function TaskDetails({task}){
    const { language, t } = useLanguage();
    const dateLocale = language === 'es' ? 'es-MX' : 'en-US';
    const priorityLabels = {
        low: t('low'),
        medium: t('medium'),
        high: t('high')
    };
    const createdDate = new Date(task.createdAt);

    return(
        <article className="task-details-card">
            <div className="task-details-header">
                <div>
                    <span className="paga-eyebrow">
                        {t('taskDetails')}
                    </span>
                    <h1>
                        {task.title}
                    </h1>
                </div>
                <span className={`task-priority-${task.priority}`}>
                    {priorityLabels[task.priority] || t('medium')}
                </span>
            </div>
            <div className="task-details-status">
                <span className="details-label">
                    {t('status')}
                </span>
                <span className={task.completed ? 'status-completed' : 'status-pendind'}>
                    {task.completed ? t('completed') : t('pending')}
                </span>
            </div>
            <div className="task-details-section">
                <span className="details-label">
                    {t('description')}
                </span>
                <p>
                    {task.description || t('noTaskDescription')}
                </p>
            </div>
            <div className="task-details-section">
                <span className="details-label">
                    {t('createdAt')}
                </span>
                <p>
                    {createdDate.toLocaleDateString(dateLocale)}
                </p>
            </div>
            <div className="task-details-actions">
                <Link to="/tareas" className="btn btn-light">
                    {t('backToTasks')}
                </Link>
            </div>
        </article>
    );
}

export default TaskDetails;