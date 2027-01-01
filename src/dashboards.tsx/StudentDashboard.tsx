import {
  User,
  BookOpen,
  ClipboardCheck,
  Bell,
  CalendarDays,
  FileText,
  GraduationCap,
  Settings, 
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentDashboard() {
  const dashboardCards = [
    {
      title: 'My Profile',
      description: 'View your student profile and personal details.',
      icon: User,
      link: '/student-profile',
    },
    {
      title: 'Attendance',
      description: 'Check your subject-wise attendance.',
      icon: ClipboardCheck,
      link: '/attendance',
    },
    {
      title: 'Academic Resources',
      description: 'Access notes, syllabus and question papers.',
      icon: BookOpen,
      link: '/resources',
    },
    {
      title: 'Announcements',
      description: 'View important college announcements.',
      icon: Bell,
      link: '/announcements',
    },
    {
      title: 'Events',
      description: 'Explore college events and activities.',
      icon: CalendarDays,
      link: '/events',
    },
    {
      title: 'Academic Documents',
      description: 'Find academic documents and study materials.',
      icon: FileText,
      link: '/resources',
    },
    {
      title: 'Results',
      description: 'View your examination results and marks.',
      icon: GraduationCap,
      link: '/student-results',
    },
    {
      title: 'Library',
      description: 'Explore library books and resources.',
      icon: BookOpen,
      link: '/student-library',
    },
    {
      title: 'Notifications',
      description: 'View your latest student notifications.',
      icon: Bell,
      link: '/student-notifications',
    },
    {
  title: 'Settings',
  description: 'Manage your account preferences.',
  icon: Settings,
  link: '/settings',
},
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <GraduationCap size={40} className="text-yellow-400" />
            <div>
              <h1 className="text-3xl font-bold">Student Dashboard</h1>
              <p className="mt-1 text-blue-100">
                Welcome to CAMPUS CONNECT
              </p>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-semibold">
            Welcome, Student!
          </h2>

          <p className="mt-2 text-blue-100">
            Your academic information and college activities in one place.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Department</p>
            <h3 className="mt-2 text-xl font-bold text-blue-950">
              Computer Science
            </h3>
            <p className="mt-1 text-sm text-slate-500">CSE</p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Academic Year</p>
            <h3 className="mt-2 text-xl font-bold text-blue-950">
              Student Year
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your academic year will appear here.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Semester</p>
            <h3 className="mt-2 text-xl font-bold text-blue-950">
              Semester Details
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your semester will appear here.
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-blue-950">
            Student Services
          </h2>
          <p className="mt-2 text-slate-600">
            Access your academic services and college information.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardCards.map((card) => {
            const Icon = card.icon

            return (
              <Link
                key={card.title}
                to={card.link}
                className="group rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-blue-950">
                  {card.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {card.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700">
                  Explore <ArrowRight size={17} />
                </span>
              </Link>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default StudentDashboard