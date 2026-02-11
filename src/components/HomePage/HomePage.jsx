import { useEffect, useState } from 'react';
import styles from './HomePage.module.css';
import { NavLink } from 'react-router-dom';

function HomePage() {
  const [todoList, setTodoList] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSorted, setIsSorted] = useState(false);

  useEffect(() => {
    fetch('http://localhost:3005/todos')
      .then((response) => response.json())
      .then((loadedData) => {
        setTodoList(loadedData);
      });
  }, []);

  const newTask = { title: newTaskText, completed: false };

  const handleChange = (e) => {
    setNewTaskText(e.target.value);
  };
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleAddTask = () => {
    setIsLoading(true);
    fetch('http://localhost:3005/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify(newTask),
    })
      .then((response) => response.json())
      .then((newTask) => {
        setTodoList([...todoList, newTask]);
        setNewTaskText('');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleToggleCheckbox = (id, completed) => {
    fetch(`http://localhost:3005/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        completed: !completed,
      }),
    })
      .then((response) => response.json())
      .then((updatedTaskFromServer) => {
        const newUpdatedTodoList = todoList.map((todo) => {
          if (todo.id === id) {
            return updatedTaskFromServer;
          }
          return todo;
        });
        return setTodoList(newUpdatedTodoList);
      });
  };

  const filteredTodos = todoList.filter((todo) =>
    todo.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  let displayTools = filteredTodos;

  if (isSorted) {
    displayTools = [...filteredTodos].sort((a, b) => {
      return a.title.localeCompare(b.title);
    });
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Список дел</h1>
      <form className={styles.form} onSubmit={handleAddTask}>
        <input
          className={styles.input}
          type='text'
          placeholder='Что нужно сделать?'
          value={newTaskText}
          onChange={handleChange}
        />
        <button className={styles.button} type='submit'>
          Добавить
        </button>
      </form>
      <div className={styles.searchContainer}>
        <label className={styles.searchLabel} htmlFor='search'>
          Найти задачу:{' '}
        </label>
        <input
          className={styles.searchInput}
          type='search'
          id='search'
          placeholder='Введите фразу...'
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <button
        className={styles.sortButton}
        onClick={() => setIsSorted(!isSorted)}
      >
        {!isSorted ? 'Сортировать по алфавиту' : 'Обычная сортировка'}
      </button>
      {todoList.length === 0 && (
        <p className={styles.emptyMessage}>
          Список дел пуст. Добавьте первую задачу!
        </p>
      )}

      {searchQuery && filteredTodos.length === 0 && (
        <p className={styles.notFoundMessage}>
          По запросу "{searchQuery}" ничего не найдено
        </p>
      )}
      {isLoading ? (
        <h1 className={styles.loading}>Загрузка...</h1>
      ) : (
        <ul className={styles.taskList}>
          {displayTools.map(({ id, title, completed }) => (
            <li className={styles.taskItem} key={id}>
              <input
                className={styles.checkbox}
                type='checkbox'
                checked={completed}
                onChange={() => handleToggleCheckbox(id, completed)}
              />
              <NavLink className={styles.taskLink} to={`/taskpage/${id}`}>
                {title}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HomePage;
