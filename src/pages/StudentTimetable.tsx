import { Clock, CalendarDays } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentTimetable() {
  const timetable = [
    { day: 'Monday', subjects: ['Mathematics', 'Programming', 'Database'] },
    { day: 'Tuesday', subjects: ['English', 'Computer Networks', 'Mathematics'] },
    { day: 'Wednesday', subjects: ['Programming', 'Database', 'Computer Networks'] },
    { day: 'Thursday', subjects: ['Mathematics', 'English', 'Programming'] },
    { day: 'Friday', subjects: ['Database', 'Computer Networks', 'English'] },
    { day: 'Saturday', subjects: ['Lab Practice', 'Library', 'Mentoring'] },
  ]

  const times = ['9:00 - 10:00', '10:00 - 11:00', '11:15 - 12:15']

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <CalendarDays size={36} className="text-yellow-400" />
            <div>
              <h1 className="text-3xl font-bold">My Timetable</h1>
              <p className="mt-2 text-blue-100">
                View your weekly class schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex items-center gap-2 text-blue-950">
          <Clock size={22} />
          <h2 className="text-xl font-bold">Weekly Class Schedule</h2>
        </div>

        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="p-4">Day</th>
                {times.map((time) => (
                  <th key={time} className="p-4">{time}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {timetable.map((day) => (
                <tr key={day.day} className="border-t">
                  <td className="p-4 font-bold text-blue-950">{day.day}</td>
                  {day.subjects.map((subject, index) => (
                    <td key={index} className="p-4 text-slate-600">
                      {subject}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Note: This is sample timetable information. Actual college schedules
          can be connected later.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default StudentTimetable