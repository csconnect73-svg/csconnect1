import {
  Bell,
  CalendarDays,
  AlertCircle,
  Info,
  CheckCircle2,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentNotifications() {
  const notifications = [
    {
      id: 1,
      title: 'Examination Announcement',
      message: 'Examination schedule information is available.',
      date: 'Recently',
      type: 'important',
    },
    {
      id: 2,
      title: 'Attendance Update',
      message: 'Check your latest subject-wise attendance.',
      date: 'Recently',
      type: 'success',
    },
    {
      id: 3,
      title: 'College Event',
      message: 'Check the upcoming college events and activities.',
      date: 'Recently',
      type: 'info',
    },
    {
      id: 4,
      title: 'Academic Resources',
      message: 'New learning materials may be available.',
      date: 'Recently',
      type: 'info',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <Bell size={38} className="text-yellow-400" />
            <div>
              <h1 className="text-3xl font-bold">Notifications</h1>
              <p className="mt-2 text-blue-100">
                Stay updated with college information.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <h2 className="mb-6 text-2xl font-bold text-blue-950">
          Recent Notifications
        </h2>

        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex gap-4 rounded-xl border bg-white p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                {notification.type === 'important' ? (
                  <AlertCircle size={24} />
                ) : notification.type === 'success' ? (
                  <CheckCircle2 size={24} />
                ) : (
                  <Info size={24} />
                )}
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-blue-950">
                  {notification.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {notification.message}
                </p>

                <p className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <CalendarDays size={14} />
                  {notification.date}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Note: These are sample notifications. Real-time notifications
          will be connected later.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default StudentNotifications