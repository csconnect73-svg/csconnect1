import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Bell,
  Megaphone,
  CalendarDays,
  Info,
} from 'lucide-react';

const notifications = [
  {
    title: 'Internal Assessment Announcement',
    message: 'Students are requested to prepare for the upcoming internal assessment.',
    type: 'Academic',
    date: 'To be announced',
  },
  {
    title: 'College Event',
    message: 'Stay updated about upcoming college events and activities.',
    type: 'Event',
    date: 'To be announced',
  },
  {
    title: 'Important Notice',
    message: 'Please check the student dashboard regularly for important updates.',
    type: 'General',
    date: 'To be announced',
  },
];

export default function AdminNotifications() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Notification Management
          </h1>

          <p className="mt-2 text-slate-600">
            View and manage important college notifications.
          </p>

          <div className="mb-6 mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Bell className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Notifications</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Megaphone className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Academic Notices</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CalendarDays className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Event Notices</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>
          </div>

          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Info size={22} />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-bold text-slate-900">
                      {notification.title}
                    </h2>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {notification.type}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">
                    {notification.message}
                  </p>

                  <p className="mt-3 text-xs text-slate-400">
                    {notification.date}
                  </p>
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