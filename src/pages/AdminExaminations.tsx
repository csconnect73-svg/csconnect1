import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  ClipboardList,
  CalendarDays,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const examinations = [
  {
    name: 'Internal Assessment 1',
    semester: 'Semester 2',
    date: 'To be announced',
    status: 'Upcoming',
  },
  {
    name: 'Internal Assessment 2',
    semester: 'Semester 2',
    date: 'To be announced',
    status: 'Upcoming',
  },
  {
    name: 'Semester Examination',
    semester: 'Semester 1',
    date: 'Completed',
    status: 'Completed',
  },
];

export default function AdminExaminations() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="font-semibold text-amber-600">
              ADMINISTRATION
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Examination Management
            </h1>
            <p className="mt-2 text-slate-600">
              View and manage college examinations.
            </p>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <ClipboardList className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Examinations</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Clock className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Upcoming</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Completed</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Examination Schedule
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Examination</th>
                    <th className="p-4">Semester</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {examinations.map((exam) => (
                    <tr key={exam.name} className="border-t border-slate-200">
                      <td className="p-4 font-semibold text-slate-800">
                        {exam.name}
                      </td>
                      <td className="p-4 text-slate-600">
                        {exam.semester}
                      </td>
                      <td className="p-4 text-slate-600">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={16} />
                          {exam.date}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                          {exam.status}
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