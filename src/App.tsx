import { BrowserRouter, Routes, Route } from 'react-router-dom'
import StudentResults from './pages/StudentResults'
import StudentLibrary from './pages/StudentLibrary'
import StudentNotifications from './pages/StudentNotifications'
import AdminEvents from './pages/AdminEvents'
import AdminResources from './pages/AdminResources' 
import AdminAnnouncements from './pages/AdminAnnouncements' 
import AttendanceManagement from './pages/AttendanceManagement'
import Students from './pages/Students'
import AdminDashboard from './dashboards.tsx/AdminDashboard'
import Backlog from './pages/Backlog'
import Notifications from './pages/Notifications'  
import Announcements from './pages/Announcements' 
import Attendance from './pages/Attendance'
import StudentProfile from './pages/StudentProfile'
import StudentDashboard from './dashboards.tsx/StudentDashboard'
import Home from './pages/Home'
import StudentLogin from './pages/studentLogin'
import AdminLogin from './pages/AdminLogin'
import StudentRegister from './pages/StudentRegister'
import About from './pages/About'
import Contact from './pages/Contact'
import Departments from './pages/Departments'
import Facilities from './pages/Facilities'
import Events from './pages/Events'
import Resources from './pages/Resources'
import Mentor from './pages/Mentor'
import Settings from './pages/Settings'
import AdminAcademicRecords from './pages/AdminAcademicRecords'
import AdminStaff from './pages/AdminStaff'
import AdminDepartments from './pages/AdminDepartments'
import AdminNotifications from './pages/AdminNotifications'
import AdminExaminations from './pages/AdminExaminations'
import AdminFees from './pages/AdminFees'
import AdminHostel from './pages/AdminHostel'
import AdminLibrary from './pages/AdminLibrary'
import AdminResults from './pages/AdminResults'
import AdminSemesters from './pages/AdminSemesters'
import AdminTimetable from './pages/AdminTimetable'
import AdminTransport from './pages/AdminTransport'

function App() {
  return (
    <BrowserRouter>
      <Routes>  
        <Route path="/student-results" element={<StudentResults />} />
        <Route path="/student-library" element={<StudentLibrary />} />
        <Route path="/student-notifications" element={<StudentNotifications />} />
        <Route path="/admin-events" element={<AdminEvents />} />
        <Route path="/admin-resources" element={<AdminResources />} />
        <Route path="/admin-announcements" element={<AdminAnnouncements />} />
        <Route path="/attendance-management" element={<AttendanceManagement />} />
        <Route path="/students" element={<Students />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/backlog" element={<Backlog />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/events" element={<Events />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/mentor" element={<Mentor />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin-academic-records" element={<AdminAcademicRecords />} />
        <Route path="/admin-staff" element={<AdminStaff />} />
        <Route path="/admin-departments" element={<AdminDepartments />} />
        <Route path="/admin-notifications" element={<AdminNotifications />} />
        <Route path="/admin-examinations" element={<AdminExaminations />} />
        <Route path="/admin-fees" element={<AdminFees />} />
        <Route path="/admin-hostel" element={<AdminHostel />} />
        <Route path="/admin-library" element={<AdminLibrary />} />
        <Route path="/admin-results" element={<AdminResults />} />
        <Route path="/admin-semesters" element={<AdminSemesters />} />
        <Route path="/admin-timetable" element={<AdminTimetable />} />
        <Route path="/admin-transport" element={<AdminTransport />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App