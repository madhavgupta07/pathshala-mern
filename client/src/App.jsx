import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Home from './pages/Home';
import Library from './pages/Library';
import Lesson from './pages/Lesson';
import Subjects from './pages/Subjects';
import SubjectDetail from './pages/SubjectDetail';
import Practice from './pages/Practice';
import Progress from './pages/Progress';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';

function Guard({ children }) { return <ProtectedRoute>{children}</ProtectedRoute>; }
function AdminGuard({ children }) { return <AdminRoute>{children}</AdminRoute>; }

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/login" element={<Auth />} />
            <Route path="/register" element={<Auth mode="register" />} />
            <Route path="/" element={<Guard><Home /></Guard>} />
            <Route path="/library" element={<Guard><Library /></Guard>} />
            <Route path="/lesson/:id" element={<Guard><Lesson /></Guard>} />
            <Route path="/subjects" element={<Guard><Subjects /></Guard>} />
            <Route path="/subjects/:slug" element={<Guard><SubjectDetail /></Guard>} />
            <Route path="/practice" element={<Guard><Practice /></Guard>} />
            <Route path="/progress" element={<Guard><Progress /></Guard>} />
            <Route path="/admin" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
