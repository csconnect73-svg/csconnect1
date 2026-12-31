import {
  Users,
  UserCheck,
  UserX,
  Clock,
  GraduationCap,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Students() {
  const students = [
    {
      name: 'Sample Student One',
      registerNumber: 'DEMO001',
      department: 'CSE',
      year: '1st Year',
      status: 'Approved',
    },
    {
      name: 'Sample Student Two',
      registerNumber: 'DEMO002',
      department: 'CSE',
      year: '2nd Year',
      status: 'Pending',
    },
    {
      name: 'Sample Student Three',
      registerNumber: 'DEMO003',
      department: 'CSE',
      year: '3rd Year',
      status: 'Approved',
    },
    {
      name: 'Sample Student Four',
      registerNumber: 'DEMO004',
      department: 'CSE',
      year: '1st Year',
      status: 'Rejected',
    },
  ]

  const approved = students.filter(
    (student) => student.status === 'Approved'
  ).length

  const pending = students.filter(
    (student) => student.status === 'Pending'
  ).length

  const rejected = students.filter(
    (student) => student.status === 'Rejected'
  ).length

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <Users size={48} className="mx-auto mb-4 text-yellow-400" />

        <h1 className="text-4xl font-bold">
          Student Management
        </h1>

        <p className="mt-4 text-blue-100">
          Manage student records and registration status.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Users className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">Total Students</p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              {students.length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <UserCheck className="mb-3 text-green-600" size={30} />
            <p className="text-sm text-slate-500">Approved</p>
            <h2 className="mt-2 text-4xl font-bold text-green-700">
              {approved}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Clock className="mb-3 text-amber-600" size={30} />
            <p className="text-sm text-slate-500">Pending</p>
            <h2 className="mt-2 text-4xl font-bold text-amber-700">
              {pending}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <UserX className="mb-3 text-red-600" size={30} />
            <p className="text-sm text-slate-500">Rejected</p>
            <h2 className="mt-2 text-4xl font-bold text-red-700">
              {rejected}
            </h2>
          </div>

        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-950">
            Student Records
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Demonstration student information.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
          <table className="w-full min-w-[650px] text-left">

            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="p-4">Student Name</th>
                <th className="p-4">Register Number</th>
                <th className="p-4">Department</th>
                <th className="p-4">Year</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr
                  key={student.registerNumber}
                  className="border-b last:border-0 hover:bg-slate-50"
                >
                  <td className="p-4 font-semibold text-blue-950">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={19} />
                      {student.name}
                    </div>
                  </td>

                  <td className="p-4 text-slate-600">
                    {student.registerNumber}
                  </td>

                  <td className="p-4 text-slate-600">
                    {student.department}
                  </td>

                  <td className="p-4 text-slate-600">
                    {student.year}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        student.status === 'Approved'
                          ? 'bg-green-100 text-green-800'
                          : student.status === 'Pending'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Development Notice:</strong> These are sample records.
          Real student data, registration approval and rejection controls
          will be connected securely to the backend later.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Students