import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Award,
  Users,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const results = [
  {
    id: 'STU001',
    name: 'Student 1',
    semester: 'Semester 2',
    marks: '85%',
    status: 'Pass',
  },
  {
    id: 'STU002',
    name: 'Student 2',
    semester: 'Semester 2',
    marks: '42%',
    status: 'Pass',
  },
  {
    id: 'STU003',
    name: 'Student 3',
    semester: 'Semester 1',
    marks: '32%',
    status: 'Fail',
  },
];

export default function AdminResults() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Results Management
          </h1>

          <p className="mt-2 text-slate-600">
            View and manage student examination results.
          </p>

          <div className="mb-6 mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Users className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Students</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Passed</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <AlertCircle className="mb-3 text-red-600" size={28} />
              <p className="text-sm text-slate-500">Failed</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-200 p-5">
              <Award className="text-amber-600" size={25} />
              <h2 className="text-lg font-bold text-slate-900">
                Student Results
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Student ID</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Semester</th>
                    <th className="p-4">Marks</th>
                    <th className="p-4">Result</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((student) => (
                    <tr
                      key={student.id}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 font-semibold">{student.id}</td>
                      <td className="p-4">{student.name}</td>
                      <td className="p-4">{student.semester}</td>
                      <td className="p-4">{student.marks}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            student.status === 'Pass'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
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
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}