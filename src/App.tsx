import { Route, Routes } from 'react-router-dom'
import './App.css'
import PublicLayout from './layout/PublicLayout'
import { LoginPage } from './pages/publicPage/Login'
import { RegisterPage } from './pages/publicPage/Register'
import { HomePage } from './pages/publicPage/Home'
import PrivateRoute from './routes/PrivateRoute'
import AdminRoute from './routes/AdminRoutes'
import AdminLayout from './layout/AdminLayout'
import PrivateLayout from './layout/PrivateLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminTaskPage from './pages/admin/AsminTaskPage'
import UserDashboard from './pages/user/UserDashboard'

function App() {

  return (
    <>
      <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<PrivateLayout />}>
                <Route index element={<UserDashboard/>} />
            </Route>
          </Route>
          <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
             <Route index element={<AdminDashboard />} />
            <Route path="user-tasks" element={<AdminTaskPage />} />
          </Route>
        </Route>

      </Routes>
    </>
  )
}

export default App
