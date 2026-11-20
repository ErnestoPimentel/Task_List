import { useState, useEffect } from "react";
import { useLanguage } from "../../contexts/LanguageContext";

function TaskForm({ task = null, onSubmit, onCancel }){
    const { t } = useLanguage();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [validationError, setValidationError] = useState('');

    const isEditing = Boolean(task);

    useEffect(() => {
        if(!task){
            setTitle('');
            setDescription('');
            setPriority('medium');
            setDueDate('');
            setValidationError('');
            return;
        }

        setTitle(task.title);
        setDescription(task.description || '');
        setPriority(task.priority || 'medium');
        setDueDate(task.dueDate || '');
        setValidationError('');

    }, [task]);

    const handleSubmit = async(event) => {
        event.preventDefault();

        if(!title.trim()){
            setValidationError(t('requiredTitle'));
            return;
        }

        setValidationError('');

        await onSubmit(
            {
                title: title.trim(),
                description: description.trim(),
                priority,
                dueDate,
            }
        );

        if(!isEditing){
            setTitle('');
            setDescription('');
            setPriority('medium');
            setDueDate('');
        }
    };

    return(
        <form className="task-form" onSubmit={handleSubmit}>

            <div className="mb-3">
                <label htmlFor="task-title" className="form-label">
                    {t('title')}
                </label>
                <input id="task-title" type="text" className="form-control" value={title} onChange={(event) =>{ setTitle(event.target.value); setValidationError(''); }} placeholder={t('taskTitlePlaceholder')} required />
                {validationError && (
                    <div className="text-danger mt-1" role="alert">
                        {validationError}
                    </div>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="task-description" className="form-label">
                    {t('description')}
                </label>
                <textarea id="task-description" className="form-control" rows="3" value={description} onChange={(event) => setDescription(event.target.value)} placeholder={t('taskDescriptionPlaceholder')} />
            </div>

            <div className="mb-3">
                <label htmlFor="task-due-date" className="form-label">
                    {t('dueDate')}
                </label>
                <input id="task-due-date" type="datetime-local" className="form-control" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
                <div className="form-text">
                    {t('optionalField')}
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="task-priority" className="form-label">
                    {t('priority')}
                </label>
                <select id="task-priority" className="form-select" value={priority} onChange={(event) => setPriority(event.target.value)}>
                    <option value="low">
                        {t('low')}
                    </option>
                    <option value="medium">
                        {t('medium')}
                    </option>
                    <option value="high">
                        {t('high')}
                    </option>
                </select>
            </div>

            <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-light" onClick={onCancel}>
                    {t('cancel')}
                </button>
                <button type="submit" className="btn btn-primary">
                    {
                        isEditing ? t('saveChanges') : t('createTask')
                    }
                </button>
            </div>
        </form>
    );
}

export default TaskForm;