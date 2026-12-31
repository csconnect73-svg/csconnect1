import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  IndianRupee,
  Users,
  CheckCircle2,
  Clock,
} from 'lucide-react';

const feeRecords = [
  {
    id: 'STU001',
    name: 'Student 1',
    semester: 'Semester 2',
    amount: '₹5,000',
    status: 'Paid',
  },
  {
    id: 'STU002',
    name: 'Student 2',
    semester: 'Semester 2',
    amount: '₹5,000',
    status: 'Pending',
  },
  {
    id: 'STU003',
    name: 'Student 3',
    semester: 'Semester 1',
    amount: '₹4,500',
    status: 'Paid',
  },
];

export default function AdminFees() {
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
              Fee Management
            </h1>
            <p className="mt-2 text-slate-600">
              Monitor student fee records and payment status.
            </p>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Users className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Records</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Paid Records</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Clock className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Pending Records</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Student Fee Records
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Student ID</th>
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Semester</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {feeRecords.map((record) => (
                    <tr key={record.id} className="border-t border-slate-200">
                      <td className="p-4 font-semibold">{record.id}</td>
                      <td className="p-4">{record.name}</td>
                      <td className="p-4">{record.semester}</td>
                      <td className="p-4">
                        <span className="flex items-center gap-1">
                          <IndianRupee size={15} />
                          {record.amount.replace('₹', '')}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            record.status === 'Paid'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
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
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}