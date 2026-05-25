import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from "./contexts/authContext";
import Login from "./pages/login";
import Verify from "./pages/verify";
import Boards from "./pages/boards";
import Cards from "./pages/cards";
import Tasks from "./pages/tasks";
import { GlobalLoading } from './components/common/GlobalLoading';
import Toast from './components/common/Toast';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/auth/signup" replace />;
  }
  return <>{children}</>;
}

function App() {
  return (
    <>
      <GlobalLoading />
      <Toast />
      <Routes>
        <Route path='/auth/signup' element={<Login />} />
        <Route path='/auth/signin' element={<Verify />} />
        s
        <Route path='/boards' element={<PrivateRoute><Boards /></PrivateRoute>} />
        <Route path='/boards/:boardId/cards' element={<PrivateRoute><Cards /></PrivateRoute>} />
        <Route path='/boards/:boardId/cards/:cardId/tasks/:taskId' element={<PrivateRoute><Tasks /></PrivateRoute>} />
        <Route path='*' element={<Navigate to="/auth/signup" replace />} />
      </Routes>
    </>
  )
}

export default App;
