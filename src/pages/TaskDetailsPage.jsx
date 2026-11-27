import {Link, useParams} from 'react-router-dom';
import {useTasks} from '../contexts/TaskContext';
import { useLanguage } from '../contexts/LanguageContext';
import TaskDetails from '../components/tasks/TaskDetails';

function TaskDetailsPage(){
    const {taskId} = useParams();
    const {tasks, loading, error} = useTasks();
    const { t } = useLanguage();

    if(loading){
        return(
            <div className="task-empty-state">
                <div className="spinner-border" role="status" aria-label={t('loadingTasks')}>
                    <span className='visually-hidden'>
                        {t('loadingTasks')}
                    </span>
                </div>
            </div>
        );
    }

    if(error){
        return(
            <div className='alert alert-danger' role='alert'>
                {error}
            </div>
        )
    }

    const task = tasks.find((item) => item.id === taskId);

    if(!task){
        return(
            <div className="task-empty-state">
                <h3>
                    {t('taskNotFound')}
                </h3>
                <p>
                    {t('requestedTaskDoesNotExist')}
                </p>
                <Link to="/tareas" className="btn btn-primary">
                    {t('backToTaskList')}
                </Link>
            </div>
        );
    }

    return <TaskDetails task={task} />;
}

export default TaskDetailsPage;