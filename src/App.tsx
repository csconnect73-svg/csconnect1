import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'

const StudentResults = lazy(() => import('./pages/StudentResults'))
const StudentLibrary = lazy(() => import('./pages/StudentLibrary'))
const StudentNotifications = lazy(() => import('./pages/StudentNotifications'))
const AdminEvents = lazy(() => import('./pages/AdminEvents'))
const AdminResources = lazy(() => import('./pages/AdminResources'))
const AdminAnnouncements = lazy(() => import('./pages/AdminAnnouncements'))
const AttendanceManagement = lazy(() => import('./pages/AttendanceManagement'))
const Students = lazy(() => import('./pages/Students'))
const AdminDashboard = lazy(() => import('./dashboards.tsx/AdminDashboard'))
const Backlog = lazy(() => import('./pages/Backlog'))
const Notifications = lazy(() => import('./pages/Notifications'))
const Announcements = lazy(() => import('./pages/Announcements'))
const Attendance = lazy(() => import('./pages/Attendance'))
const StudentProfile = lazy(() => import('./pages/StudentProfile'))
const StudentDashboard = lazy(() => import('./dashboards.tsx/StudentDashboard'))
const Home = lazy(() => import('./pages/Home'))
const StudentLogin = lazy(() => import('./pages/studentLogin'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const StudentRegister = lazy(() => import('./pages/StudentRegister'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Departments = lazy(() => import('./pages/Departments'))
const Facilities = lazy(() => import('./pages/Facilities'))
const Events = lazy(() => import('./pages/Events'))
const Resources = lazy(() => import('./pages/Resources'))
const Mentor = lazy(() => import('./pages/Mentor'))
const Settings = lazy(() => import('./pages/Settings'))
const AdminAcademicRecords = lazy(() => import('./pages/AdminAcademicRecords'))
const AdminStaff = lazy(() => import('./pages/AdminStaff'))
const AdminDepartments = lazy(() => import('./pages/AdminDepartments'))
const AdminNotifications = lazy(() => import('./pages/AdminNotifications'))
const AdminExaminations = lazy(() => import('./pages/AdminExaminations'))
const AdminFees = lazy(() => import('./pages/AdminFees'))
const AdminHostel = lazy(() => import('./pages/AdminHostel'))
const AdminLibrary = lazy(() => import('./pages/AdminLibrary'))
const AdminResults = lazy(() => import('./pages/AdminResults'))
const AdminSemesters = lazy(() => import('./pages/AdminSemesters'))
const AdminTimetable = lazy(() => import('./pages/AdminTimetable'))
const AdminTransport = lazy(() => import('./pages/AdminTransport'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className="font-semibold text-blue-950">Loading...</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/events" element={<Events />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/student-register" element={<StudentRegister />} />

          <Route path="/student-dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
          <Route path="/student-profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
          <Route path="/student-results" element={<ProtectedRoute role="student"><StudentResults /></ProtectedRoute>} />
          <Route path="/student-library" element={<ProtectedRoute role="student"><StudentLibrary /></ProtectedRoute>} />
          <Route path="/student-notifications" element={<ProtectedRoute role="student"><StudentNotifications /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute role="student"><Attendance /></ProtectedRoute>} />
          <Route path="/backlog" element={<ProtectedRoute role="student"><Backlog /></ProtectedRoute>} />
          <Route path="/mentor" element={<ProtectedRoute role="student"><Mentor /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute role="student"><Settings /></ProtectedRoute>} />

          <Route path="/announcements" element={<Announcements />} />
          <Route path="/notifications" element={<Notifications />} />

          <Route path="/admin-dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin-events" element={<ProtectedRoute role="admin"><AdminEvents /></ProtectedRoute>} />
          <Route path="/admin-resources" element={<ProtectedRoute role="admin"><AdminResources /></ProtectedRoute>} />
          <Route path="/admin-announcements" element={<ProtectedRoute role="admin"><AdminAnnouncements /></ProtectedRoute>} />
          <Route path="/attendance-management" element={<ProtectedRoute role="admin"><AttendanceManagement /></ProtectedRoute>} />
          <Route path="/students" element={<ProtectedRoute role="admin"><Students /></ProtectedRoute>} />
          <Route path="/admin-academic-records" element={<ProtectedRoute role="admin"><AdminAcademicRecords /></ProtectedRoute>} />
          <Route path="/admin-staff" element={<ProtectedRoute role="admin"><AdminStaff /></ProtectedRoute>} />
          <Route path="/admin-departments" element={<ProtectedRoute role="admin"><AdminDepartments /></ProtectedRoute>} />
          <Route path="/admin-notifications" element={<ProtectedRoute role="admin"><AdminNotifications /></ProtectedRoute>} />
          <Route path="/admin-examinations" element={<ProtectedRoute role="admin"><AdminExaminations /></ProtectedRoute>} />
          <Route path="/admin-fees" element={<ProtectedRoute role="admin"><AdminFees /></ProtectedRoute>} />
          <Route path="/admin-hostel" element={<ProtectedRoute role="admin"><AdminHostel /></ProtectedRoute>} />
          <Route path="/admin-library" element={<ProtectedRoute role="admin"><AdminLibrary /></ProtectedRoute>} />
          <Route path="/admin-results" element={<ProtectedRoute role="admin"><AdminResults /></ProtectedRoute>} />
          <Route path="/admin-semesters" element={<ProtectedRoute role="admin"><AdminSemesters /></ProtectedRoute>} />
          <Route path="/admin-timetable" element={<ProtectedRoute role="admin"><AdminTimetable /></ProtectedRoute>} />
          <Route path="/admin-transport" element={<ProtectedRoute role="admin"><AdminTransport /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App