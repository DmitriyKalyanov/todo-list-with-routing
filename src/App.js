import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage/HomePage';
import TaskPage from './components/TaskPage/TaskPage';
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import NotFoundTaskPage from './components/NotFoundPageTask/NotFoundPageTask';

function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/taskpage/:id' element={<TaskPage />} />
      <Route path='/404' element={<NotFoundPage />} />
      <Route path='/task-page-not-found' element={<NotFoundTaskPage />} />
      <Route path='*' element={<Navigate to='/404' />} />
    </Routes>
  );
}

export default App;
