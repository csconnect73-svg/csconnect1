import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CalendarDays, CheckCircle2, Clock } from 'lucide-react';

const semesters = [
  {
    name: 'Semester 1',
    year: 'First Year',
    status: 'Completed',
    period: '2025 – 2026',
  },
  {
    name: 'Semester 2',
    year: 'First Year',
    status: 'Active',
    period: '2025 – 2026',
  },
  {
    name: 'Semester 3',
    year: 'Second Year',
    status: 'Upcoming',
    period: '2026 – 2027',
  },
  {
    name: 'Semester 4',
    year: 'Second Year',
    status: 'Upcoming',
    period: '2026 – 2027',
  },
];

export default function AdminSemesters() {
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
              Semester Management
            </h1>
            <p className="mt-2 text-slate-600">
              View and manage academic semesters.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {semesters.map((semester) => (
              <div
                key={semester.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <CalendarDays size={25} />
                </div>

                <h2 className="text-xl font-bold text-slate-900">
                  {semester.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {semester.year}
                </p>

                <p className="mt-4 text-sm text-slate-600">
                  Academic Year: {semester.period}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
                  {semester.status === 'Active' ? (
                    <CheckCircle2 className="text-green-600" size={18} />
                  ) : (
                    <Clock className="text-slate-500" size={18} />
                  )}

                  <span className="text-slate-700">
                    {semester.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}