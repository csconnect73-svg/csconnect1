import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  BedDouble,
  Users,
  CheckCircle2,
  Clock,
} from 'lucide-react';

const hostelRooms = [
  {
    room: 'A-101',
    block: 'Block A',
    capacity: 3,
    occupied: 3,
    status: 'Full',
  },
  {
    room: 'A-102',
    block: 'Block A',
    capacity: 3,
    occupied: 2,
    status: 'Available',
  },
  {
    room: 'B-201',
    block: 'Block B',
    capacity: 2,
    occupied: 1,
    status: 'Available',
  },
];

export default function AdminHostel() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Hostel Management
          </h1>

          <p className="mt-2 text-slate-600">
            Monitor hostel rooms and accommodation availability.
          </p>

          <div className="mb-6 mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <BedDouble className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Rooms</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Users className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Occupied Beds</p>
              <h2 className="text-2xl font-bold">6</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Available Beds</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold text-slate-900">
                Hostel Room Records
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Room</th>
                    <th className="p-4">Block</th>
                    <th className="p-4">Capacity</th>
                    <th className="p-4">Occupied</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {hostelRooms.map((room) => (
                    <tr
                      key={room.room}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 font-semibold">{room.room}</td>
                      <td className="p-4">{room.block}</td>
                      <td className="p-4">{room.capacity}</td>
                      <td className="p-4">{room.occupied}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            room.status === 'Full'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {room.status}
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