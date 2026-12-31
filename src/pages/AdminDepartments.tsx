import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Building2,
  GraduationCap,
  Users,
  BookOpen,
} from 'lucide-react';

const departments = [
  {
    name: 'Computer Science and Engineering',
    code: 'CSE',
    hod: 'Not Assigned',
    students: 'Sample data',
    semesters: 6,
    status: 'Active',
  },
  {
    name: 'Mechanical Engineering',
    code: 'ME',
    hod: 'Not Assigned',
    students: 'Sample data',
    semesters: 6,
    status: 'Coming Soon',
  },
  {
    name: 'Civil Engineering',
    code: 'CE',
    hod: 'Not Assigned',
    students: 'Sample data',
    semesters: 6,
    status: 'Coming Soon',
  },
];

export default function AdminDepartments() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">
              Department Management
            </h1>
            <p className="mt-2 text-slate-600">
              Manage college departments and academic divisions.
            </p>
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow">
              <Building2 className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Departments</p>
              <h2 className="mt-2 text-3xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <GraduationCap className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Active Departments</p>
              <h2 className="mt-2 text-3xl font-bold">1</h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <Users className="mb-3 text-purple-600" size={28} />
              <p className="text-sm text-slate-500">Future Departments</p>
              <h2 className="mt-2 text-3xl font-bold">2</h2>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <div className="mb-6 flex items-center gap-2">
              <BookOpen className="text-blue-600" size={23} />
              <h2 className="text-xl font-bold text-slate-800">
                College Departments
              </h2>
            </div>

            <div className="space-y-4">
              {departments.map((department) => (
                <div
                  key={department.code}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-800">
                        {department.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Department Code: {department.code}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        department.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {department.status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                    <p>HOD: {department.hod}</p>
                    <p>Students: {department.students}</p>
                    <p>Semesters: {department.semesters}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Demonstration information only. Department creation,
              editing and assignment will be implemented later.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}