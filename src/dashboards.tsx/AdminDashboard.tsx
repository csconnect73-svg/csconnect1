import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  Megaphone,
  BookOpen,
  CalendarDays,
  FileText,
  Settings,
  GraduationCap,
  Bell,
  BookMarked,
  Wallet,
  Home,
  Award,
  Layers,
  Clock,
  Bus,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AdminDashboard() {
  const adminCards = [
    {
      title: 'Attendance Management',
      description: 'Manage student attendance records.',
      icon: ClipboardCheck,
      link: '/attendance-management',
    },
    {
      title: 'Announcements',
      description: 'Publish important college announcements.',
      icon: Megaphone,
      link: '/admin-announcements',
    },
    {
      title: 'Academic Resources',
      description: 'Manage notes, PDFs and study materials.',
      icon: BookOpen,
      link: '/admin-resources',
    },
    {
      title: 'Events Management',
      description: 'Manage college events and gallery.',
      icon: CalendarDays,
      link: '/admin-events',
    },
    {
      title: 'Academic Records',
      description: 'Manage academic and backlog information.',
      icon: FileText,
      link: '/admin-academic-records',
    },
    {
      title: 'Department Management',
      description: 'Manage departments and academic details.',
      icon: GraduationCap,
      link: '/admin-departments',
    },
    {
      title: 'Notifications',
      description: 'View important notifications.',
      icon: Bell,
      link: '/admin-notifications',
    },
    {
      title: 'Admin Settings',
      description: 'Manage administrative preferences.',
      icon: Settings,
      link: '/settings',
    },
    {
      title: 'Student Management',
      description: 'View and manage student records.',
      icon: Users,
      link: '/students',
    },
    {
      title: 'Staff Management',
      description: 'Manage HODs and lecturers.',
      icon: Users,
      link: '/admin-staff',
    },
    {
      title: 'Examinations',
      description: 'Manage examination schedules and details.',
      icon: FileText,
      link: '/admin-examinations',
    },
    {
      title: 'Fees Management',
      description: 'Manage student fees and payment records.',
      icon: Wallet,
      link: '/admin-fees',
    },
    {
      title: 'Hostel Management',
      description: 'Manage hostel facilities and student accommodation.',
      icon: Home,
      link: '/admin-hostel',
    },
    {
      title: 'Library Management',
      description: 'Manage library books and resources.',
      icon: BookMarked,
      link: '/admin-library',
    },
    {
      title: 'Results Management',
      description: 'Manage examination results and marks.',
      icon: Award,
      link: '/admin-results',
    },
    {
      title: 'Semester Management',
      description: 'Manage semesters and academic sessions.',
      icon: Layers,
      link: '/admin-semesters',
    },
    {
      title: 'Timetable Management',
      description: 'Manage class schedules and timetables.',
      icon: Clock,
      link: '/admin-timetable',
    },
    {
      title: 'Transport Management',
      description: 'Manage college transport facilities.',
      icon: Bus,
      link: '/admin-transport',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <LayoutDashboard size={35} className="text-yellow-400" />

            <h1 className="text-3xl font-bold">
              Admin Dashboard
            </h1>
          </div>

          <p className="mt-4 text-blue-100">
            Welcome to the CS CONNECT college administration panel.
          </p>

          <p className="mt-2 text-sm text-blue-200">
            Manage students, academics, attendance and college activities.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-blue-950">
            Administration Overview
          </h2>

          <p className="mt-2 text-slate-500">
            Select a management section below to continue.
          </p>

          <p className="mt-3 text-sm font-semibold text-blue-800">
            Total Management Sections: {adminCards.length}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {adminCards.map((card) => {
            const Icon = card.icon

            return (
              <Link
                key={card.title}
                to={card.link}
                className="group rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                  <Icon size={28} className="text-blue-800" />
                </div>

                <h3 className="text-lg font-bold text-blue-950">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {card.description}
                </p>

                <span className="mt-5 inline-block text-sm font-semibold text-blue-800">
                  Open Section →
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Development Notice:</strong> This is currently a
          demonstration dashboard. Actual administrative permissions,
          student records and management operations will be implemented
          through the secure backend.
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminDashboard