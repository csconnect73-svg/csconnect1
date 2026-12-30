import {
  ClipboardCheck,
  BookOpen,
  CalendarDays,
  TrendingUp,
  AlertCircle,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Attendance() {
  const subjects = [
    {
      name: 'Programming in C',
      attended: 38,
      total: 45,
      percentage: 84,
    },
    {
      name: 'Database Management System',
      attended: 35,
      total: 45,
      percentage: 78,
    },
    {
      name: 'Computer Networks',
      attended: 32,
      total: 45,
      percentage: 71,
    },
    {
      name: 'Operating Systems',
      attended: 40,
      total: 45,
      percentage: 89,
    },
    {
      name: 'Software Engineering',
      attended: 36,
      total: 45,
      percentage: 80,
    },
  ]

  const overallPercentage = 80

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <ClipboardCheck
          size={50}
          className="mx-auto mb-4 text-yellow-400"
        />
        <h1 className="text-4xl font-bold">Student Attendance</h1>
        <p className="mt-4 text-blue-100">
          Monitor your subject-wise attendance and academic participation.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-12">

        {/* Overall Attendance */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <TrendingUp className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">
              Overall Attendance
            </p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              {overallPercentage}%
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <BookOpen className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">
              Total Subjects
            </p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              {subjects.length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-7 shadow-sm">
            <CalendarDays className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">
              Minimum Attendance Required
            </p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              75%
            </h2>
          </div>

        </div>

        {/* Attendance Status */}
        <div className="mb-10 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-blue-800" size={25} />
            <div>
              <h3 className="font-bold text-blue-950">
                Attendance Overview
              </h3>
              <p className="mt-1 text-sm text-blue-800">
                Sample attendance data is displayed for demonstration.
                Actual records will be connected later.
              </p>
            </div>
          </div>
        </div>

        {/* Subject-wise Attendance */}
        <h2 className="mb-6 text-2xl font-bold text-blue-950">
          Subject-wise Attendance
        </h2>

        <div className="space-y-5">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-blue-950">
                  {subject.name}
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-bold ${
                    subject.percentage >= 75
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {subject.percentage}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    subject.percentage >= 75
                      ? 'bg-green-600'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${subject.percentage}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between text-sm text-slate-500">
                <span>
                  Attended: {subject.attended}
                </span>
                <span>
                  Total: {subject.total}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-blue-950 p-7 text-white">
          <h3 className="text-xl font-bold">
            Attendance Requirement
          </h3>
          <p className="mt-3 leading-7 text-blue-100">
            Students should maintain at least 75% attendance.
            Please monitor your attendance regularly.
          </p>
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Attendance