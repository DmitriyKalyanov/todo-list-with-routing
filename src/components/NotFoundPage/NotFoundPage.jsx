import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.subtitle}>Такой страницы не существует</p>
      <button className={styles.button} onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
};

export default NotFoundPage;
