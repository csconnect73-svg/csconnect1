import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  FileText,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
} from 'lucide-react';

const records = [
  {
    name: 'Student One',
    registerNumber: 'DEMO001',
    department: 'CSE',
    semester: 'Semester 3',
    attendance: '84%',
    status: 'Eligible',
  },
  {
    name: 'Student Two',
    registerNumber: 'DEMO002',
    department: 'CSE',
    semester: 'Semester 3',
    attendance: '68%',
    status: 'Review Required',
  },
  {
    name: 'Student Three',
    registerNumber: 'DEMO003',
    department: 'CSE',
    semester: 'Semester 5',
    attendance: '91%',
    status: 'Eligible',
  },
];

export default function AdminAcademicRecords() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">
              Academic Records
            </h1>
            <p className="mt-2 text-slate-600">
              View student academic record summaries.
            </p>
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow">
              <GraduationCap className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Students Listed</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                3
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <ClipboardCheck className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Eligible</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                2
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <BookOpen className="mb-3 text-orange-600" size={28} />
              <p className="text-sm text-slate-500">Review Required</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                1
              </h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-white shadow">
            <div className="flex items-center gap-2 border-b border-slate-200 p-6">
              <FileText className="text-blue-600" size={22} />
              <h2 className="text-xl font-bold text-slate-800">
                Student Academic Summary
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Register Number</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Semester</th>
                    <th className="p-4">Attendance</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr
                      key={record.registerNumber}
                      className="border-t border-slate-100"
                    >
                      <td className="p-4 font-medium text-slate-800">
                        {record.name}
                      </td>
                      <td className="p-4 text-slate-600">
                        {record.registerNumber}
                      </td>
                      <td className="p-4 text-slate-600">
                        {record.department}
                      </td>
                      <td className="p-4 text-slate-600">
                        {record.semester}
                      </td>
                      <td className="p-4 text-slate-600">
                        {record.attendance}
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            record.status === 'Eligible'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="p-5 text-sm text-slate-500">
              Demonstration records only. Real student academic data
              will be connected to the database in a later phase.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}