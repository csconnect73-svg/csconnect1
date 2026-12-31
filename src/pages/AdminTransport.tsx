import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Bus,
  Users,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

const transportRoutes = [
  {
    id: 'BUS001',
    route: 'Hassan – Belur',
    vehicle: 'KA-13-B-1001',
    driver: 'Driver 1',
    students: 35,
    status: 'Active',
  },
  {
    id: 'BUS002',
    route: 'Hassan – Arsikere',
    vehicle: 'KA-13-B-1002',
    driver: 'Driver 2',
    students: 28,
    status: 'Active',
  },
  {
    id: 'BUS003',
    route: 'Hassan – Channarayapatna',
    vehicle: 'KA-13-B-1003',
    driver: 'Driver 3',
    students: 30,
    status: 'Inactive',
  },
];

export default function AdminTransport() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Transport Management
          </h1>

          <p className="mt-2 text-slate-600">
            Monitor college buses and transportation routes.
          </p>

          <div className="mb-6 mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Bus className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Buses</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Users className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Students Using Transport</p>
              <h2 className="text-2xl font-bold">93</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Active Routes</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Bus and Route Records
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Bus ID</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Vehicle Number</th>
                    <th className="p-4">Driver</th>
                    <th className="p-4">Students</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {transportRoutes.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 font-semibold">{item.id}</td>
                      <td className="p-4">
                        <span className="flex items-center gap-2">
                          <MapPin size={15} />
                          {item.route}
                        </span>
                      </td>
                      <td className="p-4">{item.vehicle}</td>
                      <td className="p-4">{item.driver}</td>
                      <td className="p-4">{item.students}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.status}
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