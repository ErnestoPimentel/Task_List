import { useState } from 'react';
import { useTasks } from '../../contexts/TaskContext';
import { useLanguage } from '../../contexts/LanguageContext';
import TaskItem from './TaskItem';

function TaskList( {onEdit} ){
    const {
        tasks,
        loading,
        error
    } = useTasks();

    const { t } = useLanguage();
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    
    const normalizedSearch = search.trim().toLocaleLowerCase();

    const filteredTasks = tasks.filter(
        (task) => {
            const searchableText = `${task.title ?? ''} ${task.description ?? ''}`.toLocaleLowerCase();
            const matchesSearch = searchableText.includes(normalizedSearch);
            const matchesStatus = statusFilter === 'all' || (statusFilter === 'completed' ? task.completed : !task.completed);
            const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        }
    );

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('all');
        setPriorityFilter('all');
    };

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
        <>
            <div className='row g-3 mb-4'>
                <div className='col-12 col-lg-4'>
                    <label htmlFor='task-search' className='form-label'>
                        {t('search')}
                    </label>
                    <input
                        id='task-search'
                        type='search'
                        className='form-control'
                        value={search}
                        onChange={(event) => 
                            setSearch(event.target.value)
                        }
                        placeholder={t('searchTasks')} 
                    />
                </div>
                <div className='col-12 col-md-6 col-lg-4'>
                    <label htmlFor='task-status-filter' className='form-label'>
                        {t('filterByStatus')}
                    </label>
                    <select id='task-status-filter' className='form-select' value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                        <option value='all'>
                            {t('allStatuses')}
                        </option>
                        <option value='pending'>
                            {t('pending')}
                        </option>
                        <option value='completed'>
                            {t('completed')}
                        </option>
                    </select>
                </div>
                <div className='col-12 col-md-6 col-lg-4'>
                    <label htmlFor='task-priority-filter' className='form-label'>
                        {t('filterByPriority')}
                    </label>
                    <select id='task-priority-filter' className='form-select' value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
                        <option value='all'>
                            {t('allPriorities')}
                        </option>
                        <option value='high'>
                            {t('high')}
                        </option>
                        <option value='medium'>
                            {t('medium')}
                        </option>
                        <option value='low'>
                            {t('low')}
                        </option>
                    </select>
                </div>
            </div>

            {
                filteredTasks.length === 0 ? (
                    <div className='task-empty-state'>
                        <h3>
                            {t('noMatchingTasks')}
                        </h3>
                        <p>
                            {t('adjustFilters')}
                        </p>
                        <button type='button' className='btn btn-outline-primary mt-3' onClick={clearFilters}>
                            {t('clearFilters')}
                        </button>
                    </div>
                ) : (
                    <div className='task-list'>
                        {filteredTasks.map((task) => (
                            <TaskItem key={task.id} task={task} onEdit={onEdit} />
                        ))}
                    </div>
                )
            }
        </>
    );
}

export default TaskList;