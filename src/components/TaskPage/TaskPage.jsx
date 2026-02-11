import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './TaskPage.module.css';

const TaskPage = () => {
  const [task, setTask] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState('');

  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3005/todos/${params.id}`)
      .then((response) => response.json())
      .then((loadedTask) => {
        if (!loadedTask.id) {
          navigate('/task-page-not-found');
        }
        setTask(loadedTask);
      });
  }, [params.id, navigate]);

  const handleEditingTextTask = () => {
    setIsEditing(true);
    fetch(`http://localhost:3005/todos/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: editedText,
      }),
    })
      .then((response) => response.json())
      .then((loadedTask) => {
        setTask(loadedTask);
        setIsEditing(false);
      });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedText(task.title);
  };

  const handleDeleteTask = () => {
    setIsDeleting(true);
    fetch(`http://localhost:3005/todos/${params.id}`, {
      method: 'DELETE',
    })
      .then((response) => response.json())
      .then(() => {
        navigate('/');
      })
      .finally(() => setIsDeleting(false));
  };

  if (!task || !task.id) {
    return <div className={styles.loading}>Загрузка...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.taskCard}>
        {isEditing ? (
          <div className={styles.editContainer}>
            <textarea
              className={styles.textarea}
              placeholder='Введите текст задачи'
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
            />
            <div className={styles.buttonGroup}>
              <button
                className={styles.saveButton}
                onClick={() => handleEditingTextTask()}
              >
                Сохранить
              </button>
              <button
                className={styles.cancelButton}
                onClick={() => handleCancel()}
              >
                Отмена
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 className={styles.taskTitle}>{task.title}</h2>
            <div className={styles.buttonGroup}>
              <button
                className={styles.editButton}
                onClick={() => setIsEditing(true)}
              >
                Редактировать
              </button>
            </div>
          </div>
        )}

        <div className={styles.buttonGroup}>
          <button
            className={styles.deleteButton}
            disabled={isDeleting}
            onClick={() => handleDeleteTask()}
          >
            {isDeleting ? 'Удаление...' : 'Удалить'}
          </button>
          <button className={styles.backButton} onClick={() => navigate('/')}>
            Назад к списку
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskPage;
