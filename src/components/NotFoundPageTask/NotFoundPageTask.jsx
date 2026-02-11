import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPageTask.module.css';

const NotFoundTaskPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Задача не найдена</h1>
      <p className={styles.message}>
        Такой задачи не существует или она была удалена
      </p>
      <button className={styles.button} onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
};

export default NotFoundTaskPage;
