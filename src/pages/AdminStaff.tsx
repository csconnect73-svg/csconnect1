import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Users,
  UserPlus,
  GraduationCap,
  BriefcaseBusiness,
} from 'lucide-react';

const staff = [
  {
    name: 'Staff Member One',
    designation: 'HOD',
    department: 'Computer Science',
    email: 'hod@example.com',
    status: 'Active',
  },
  {
    name: 'Staff Member Two',
    designation: 'Lecturer',
    department: 'Computer Science',
    email: 'lecturer1@example.com',
    status: 'Active',
  },
  {
    name: 'Staff Member Three',
    designation: 'Lecturer',
    department: 'Computer Science',
    email: 'lecturer2@example.com',
    status: 'Active',
  },
];

export default function AdminStaff() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Staff Management
              </h1>
              <p className="mt-2 text-slate-600">
                Manage HODs and lecturers.
              </p>
            </div>

            <button
              type="button"
              disabled
              title="Staff invitations will be implemented later"
              className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-blue-300 px-5 py-3 font-semibold text-white"
            >
              <UserPlus size={19} />
              Add Staff
            </button>
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow">
              <Users className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Staff</p>
              <h2 className="mt-2 text-3xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <GraduationCap className="mb-3 text-purple-600" size={28} />
              <p className="text-sm text-slate-500">HODs</p>
              <h2 className="mt-2 text-3xl font-bold">1</h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <BriefcaseBusiness className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Lecturers</p>
              <h2 className="mt-2 text-3xl font-bold">2</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-white shadow">
            <div className="border-b p-6">
              <h2 className="text-xl font-bold text-slate-800">
                Staff Directory
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Designation</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {staff.map((member) => (
                    <tr
                      key={member.email}
                      className="border-t border-slate-100"
                    >
                      <td className="p-4 font-semibold text-slate-800">
                        {member.name}
                      </td>
                      <td className="p-4">{member.designation}</td>
                      <td className="p-4">{member.department}</td>
                      <td className="p-4">{member.email}</td>
                      <td className="p-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="p-5 text-sm text-slate-500">
              Demonstration data only. Real staff records and staff
              invitations will be connected to the backend later.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}