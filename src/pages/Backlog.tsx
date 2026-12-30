import {
  BookOpen,
  GraduationCap,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Backlog() {
  const backlogs = [
    {
      subject: 'Engineering Mathematics',
      code: 'MAT101',
      semester: 'Semester 1',
      status: 'Pending',
      attempts: 1,
    },
    {
      subject: 'Programming in C',
      code: 'CSE102',
      semester: 'Semester 2',
      status: 'Cleared',
      attempts: 2,
    },
    {
      subject: 'Computer Networks',
      code: 'CSE301',
      semester: 'Semester 3',
      status: 'Pending',
      attempts: 1,
    },
  ]

  const pending = backlogs.filter(
    (item) => item.status === 'Pending'
  ).length

  const cleared = backlogs.filter(
    (item) => item.status === 'Cleared'
  ).length

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <GraduationCap
          size={50}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          Student Backlog Details
        </h1>

        <p className="mt-4 text-blue-100">
          Monitor your pending and cleared subjects.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-12">

        {/* Summary Cards */}
        <div className="mb-10 grid gap-6 sm:grid-cols-3">

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <BookOpen className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">Total Subjects</p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              {backlogs.length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Clock className="mb-3 text-red-600" size={30} />
            <p className="text-sm text-slate-500">Pending Subjects</p>
            <h2 className="mt-2 text-4xl font-bold text-red-700">
              {pending}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <CheckCircle className="mb-3 text-green-600" size={30} />
            <p className="text-sm text-slate-500">Cleared Subjects</p>
            <h2 className="mt-2 text-4xl font-bold text-green-700">
              {cleared}
            </h2>
          </div>

        </div>

        {/* Information Notice */}
        <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-blue-800" size={25} />

            <div>
              <h3 className="font-bold text-blue-950">
                Backlog Information
              </h3>

              <p className="mt-1 text-sm text-blue-800">
                The subjects shown below are sample records for demonstration.
                Official backlog information will be provided through the college system.
              </p>
            </div>
          </div>
        </div>

        {/* Backlog List */}
        <h2 className="mb-6 text-2xl font-bold text-blue-950">
          Subject-wise Backlog Records
        </h2>

        <div className="space-y-5">
          {backlogs.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                  <div className="flex items-center gap-3">
                    <FileText className="text-blue-800" size={25} />

                    <h3 className="text-lg font-bold text-blue-950">
                      {item.subject}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    Subject Code: {item.code}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.semester} • Attempts: {item.attempts}
                  </p>
                </div>

                <span
                  className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${
                    item.status === 'Cleared'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {item.status}
                </span>

              </div>
            </div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Backlog