import { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

function TaskForm({ task = null, onSubmit, onCancel }) {
    const { t } = useLanguage();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [validationError, setValidationError] = useState('');
    const [submitError, setSubmitError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isEditing = Boolean(task);

    useEffect(() => {
        if (!task) {
            setTitle('');
            setDescription('');
            setPriority('medium');
            setDueDate('');
            setValidationError('');
            setSubmitError('');
            return;
        }

        setTitle(task.title);
        setDescription(task.description || '');
        setPriority(task.priority || 'medium');
        setDueDate(task.dueDate || '');
        setValidationError('');
        setSubmitError('');
    }, [task]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (!title.trim()) {
            setValidationError(t('requiredTitle'));
            setSubmitError('');
            return;
        }

        setValidationError('');
        setSubmitError('');
        setIsSubmitting(true);

        try {
            await onSubmit({
                title: title.trim(),
                description: description.trim(),
                priority,
                dueDate
            });

            if (!isEditing) {
                setTitle('');
                setDescription('');
                setPriority('medium');
                setDueDate('');
            }
        } catch {
            setSubmitError(t('saveTaskError'));
        } finally {
            setIsSubmitting(false);
        }
    };

    const clearSubmitError = () => {
        setSubmitError('');
    };

    return (
        <form
            className="task-form"
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
        >
            {submitError && (
                <div className="alert alert-danger" role="alert">
                    {submitError}
                </div>
            )}

            <div className="mb-3">
                <label htmlFor="task-title" className="form-label">
                    {t('title')}
                </label>
                <input
                    id="task-title"
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value);
                        setValidationError('');
                        clearSubmitError();
                    }}
                    placeholder={t('taskTitlePlaceholder')}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={
                        validationError ? 'task-title-error' : undefined
                    }
                    disabled={isSubmitting}
                />

                {validationError && (
                    <div
                        id="task-title-error"
                        className="text-danger mt-1"
                        role="alert"
                    >
                        {validationError}
                    </div>
                )}
            </div>

            <div className="mb-3">
                <label htmlFor="task-description" className="form-label">
                    {t('description')}
                </label>
                <textarea
                    id="task-description"
                    className="form-control"
                    rows="3"
                    value={description}
                    onChange={(event) => {
                        setDescription(event.target.value);
                        clearSubmitError();
                    }}
                    placeholder={t('taskDescriptionPlaceholder')}
                    disabled={isSubmitting}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="task-due-date" className="form-label">
                    {t('dueDate')}
                </label>
                <input
                    id="task-due-date"
                    type="datetime-local"
                    className="form-control"
                    value={dueDate}
                    onChange={(event) => {
                        setDueDate(event.target.value);
                        clearSubmitError();
                    }}
                    disabled={isSubmitting}
                />
                <div className="form-text">
                    {t('optionalField')}
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="task-priority" className="form-label">
                    {t('priority')}
                </label>
                <select
                    id="task-priority"
                    className="form-select"
                    value={priority}
                    onChange={(event) => {
                        setPriority(event.target.value);
                        clearSubmitError();
                    }}
                    disabled={isSubmitting}
                >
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
                <button
                    type="button"
                    className="btn btn-light"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    {t('cancel')}
                </button>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? t('saving')
                        : isEditing
                            ? t('saveChanges')
                            : t('createTask')}
                </button>
            </div>
        </form>
    );
}

export default TaskForm;