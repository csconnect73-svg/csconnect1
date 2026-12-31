import {
  ClipboardCheck,
  Users,
  TrendingUp,
  AlertTriangle,
  BookOpen,
  CheckCircle,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AttendanceManagement() {
  const attendanceRecords = [
    {
      subject: 'Programming in C',
      code: 'CSE101',
      totalStudents: 45,
      average: 84,
      below75: 5,
    },
    {
      subject: 'Database Management Systems',
      code: 'CSE202',
      totalStudents: 45,
      average: 78,
      below75: 8,
    },
    {
      subject: 'Computer Networks',
      code: 'CSE301',
      totalStudents: 45,
      average: 71,
      below75: 14,
    },
    {
      subject: 'Operating Systems',
      code: 'CSE302',
      totalStudents: 45,
      average: 89,
      below75: 3,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <ClipboardCheck
          size={48}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          Attendance Management
        </h1>

        <p className="mt-4 text-blue-100">
          Monitor student attendance and subject-wise performance.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Users className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">Total Students</p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">45</h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <TrendingUp className="mb-3 text-green-600" size={30} />
            <p className="text-sm text-slate-500">Average Attendance</p>
            <h2 className="mt-2 text-4xl font-bold text-green-700">81%</h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <AlertTriangle className="mb-3 text-red-600" size={30} />
            <p className="text-sm text-slate-500">Below 75%</p>
            <h2 className="mt-2 text-4xl font-bold text-red-700">14</h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <CheckCircle className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">Minimum Requirement</p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">75%</h2>
          </div>

        </div>

        <h2 className="mb-6 text-2xl font-bold text-blue-950">
          Subject-wise Attendance
        </h2>

        <div className="space-y-5">

          {attendanceRecords.map((record) => (
            <div
              key={record.code}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                <div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="text-blue-800" size={25} />

                    <h3 className="text-lg font-bold text-blue-950">
                      {record.subject}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm text-slate-500">
                    Subject Code: {record.code}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-3xl font-bold text-blue-950">
                    {record.average}%
                  </p>

                  <p className="text-xs text-slate-500">
                    Average attendance
                  </p>
                </div>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    record.average >= 75
                      ? 'bg-green-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${record.average}%` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm text-slate-600">
                <span>Total Students: {record.totalStudents}</span>

                <span>
                  Below 75%: {record.below75}
                </span>
              </div>

            </div>
          ))}

        </div>

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Development Notice:</strong> All attendance figures are
          sample data. Actual attendance marking, corrections and reports
          will be implemented through the secure backend.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default AttendanceManagement