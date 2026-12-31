import {
  Award,
  BookOpen,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentResults() {
  const results = [
    {
      subject: 'Mathematics',
      marks: 85,
      total: 100,
      grade: 'A',
      status: 'Pass',
    },
    {
      subject: 'Programming',
      marks: 92,
      total: 100,
      grade: 'A+',
      status: 'Pass',
    },
    {
      subject: 'Database Management',
      marks: 78,
      total: 100,
      grade: 'B+',
      status: 'Pass',
    },
    {
      subject: 'Computer Networks',
      marks: 81,
      total: 100,
      grade: 'A',
      status: 'Pass',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <Award size={38} className="text-yellow-400" />
            <div>
              <h1 className="text-3xl font-bold">
                Examination Results
              </h1>
              <p className="mt-2 text-blue-100">
                View your academic performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <BookOpen className="mb-3 text-blue-700" size={28} />
            <p className="text-sm text-slate-500">Total Subjects</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {results.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <CheckCircle2 className="mb-3 text-green-600" size={28} />
            <p className="text-sm text-slate-500">Subjects Passed</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {results.filter((r) => r.status === 'Pass').length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <TrendingUp className="mb-3 text-amber-600" size={28} />
            <p className="text-sm text-slate-500">Average Marks</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {Math.round(
                results.reduce((sum, r) => sum + r.marks, 0) /
                results.length
              )}%
            </h2>
          </div>

        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-xl font-bold text-blue-950">
              Semester Results
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Academic performance by subject.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-950 text-white">
                <tr>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Marks</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Grade</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {results.map((result) => (
                  <tr key={result.subject} className="border-t">
                    <td className="p-4 font-semibold text-slate-800">
                      {result.subject}
                    </td>
                    <td className="p-4">{result.marks}</td>
                    <td className="p-4">{result.total}</td>
                    <td className="p-4 font-semibold">
                      {result.grade}
                    </td>
                    <td className="p-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        {result.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Note: These are sample results for frontend demonstration.
          Actual examination records will be connected later.
        </p>

      </main>

      <Footer />
    </div>
  )
}

export default StudentResults