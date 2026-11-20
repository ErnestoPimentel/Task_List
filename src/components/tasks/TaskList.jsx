import { useTasks } from '../../contexts/TaskContext';
import { useLanguage } from '../../contexts/LanguageContext';
import TaskItem from './TaskItem';

function TaskList( {onEdit} ){
    const {
        tasks,
        loading,
        error} = useTasks();
    const { t } = useLanguage();

    if(loading){
        return(
            <div className='task-empty-state'>
                <div className='spinner-border' role='status' aria-label={t('loadingTasks')}>
                    <span className='visually-hidden'>
                        {t('loadingTasks')}
                    </span>
                </div>
            </div>
        );
    }

    if(error){
        return(
            <div className='alert alert-danger'>
                {error}
            </div>
        );
    }

    if(tasks.length === 0){
        return(
            <div className='task-empty-state'>
                <div className='task-empty-icon'>
                    ✓
                </div>
                <h3>
                    {t('noTasks')}
                </h3>
                <p>
                    {t('noTasksDescription')}
                </p>
            </div>
        );
    }

    return(
        <div className='task-list'>
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} onEdit={onEdit} />
            ))}
        </div>
    );
}

export default TaskList;