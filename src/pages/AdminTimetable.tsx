import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CalendarDays, Clock } from 'lucide-react';

const timetable = [
  { day: 'Monday', time: '9:00 – 10:00', subject: 'Mathematics', room: 'Room 101' },
  { day: 'Monday', time: '10:00 – 11:00', subject: 'Programming', room: 'Computer Lab' },
  { day: 'Tuesday', time: '9:00 – 10:00', subject: 'Physics', room: 'Room 102' },
  { day: 'Tuesday', time: '10:00 – 11:00', subject: 'English', room: 'Room 103' },
  { day: 'Wednesday', time: '9:00 – 10:00', subject: 'Programming', room: 'Computer Lab' },
  { day: 'Wednesday', time: '10:00 – 11:00', subject: 'Mathematics', room: 'Room 101' },
  { day: 'Thursday', time: '9:00 – 10:00', subject: 'Physics', room: 'Room 102' },
  { day: 'Friday', time: '9:00 – 10:00', subject: 'Practical', room: 'Computer Lab' },
];

export default function AdminTimetable() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Timetable Management
          </h1>

          <p className="mt-2 text-slate-600">
            View the weekly class timetable.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-200 p-5">
              <CalendarDays className="text-amber-600" size={25} />
              <h2 className="text-lg font-bold text-slate-900">
                Weekly Timetable – CSE
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-4">Day</th>
                    <th className="p-4">Time</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Room</th>
                  </tr>
                </thead>

                <tbody>
                  {timetable.map((item, index) => (
                    <tr
                      key={`${item.day}-${index}`}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 font-semibold text-slate-800">
                        {item.day}
                      </td>
                      <td className="p-4 text-slate-600">
                        <span className="flex items-center gap-2">
                          <Clock size={15} />
                          {item.time}
                        </span>
                      </td>
                      <td className="p-4 text-slate-700">{item.subject}</td>
                      <td className="p-4 text-slate-600">{item.room}</td>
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