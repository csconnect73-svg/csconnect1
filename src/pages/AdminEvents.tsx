import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CalendarDays,
  MapPin,
  Users,
  PlusCircle,
} from 'lucide-react';

const events = [
  {
    title: 'Technical Fest',
    category: 'Technical',
    date: 'Demo Date',
    venue: 'College Campus',
    audience: 'All Students',
    status: 'Upcoming',
  },
  {
    title: 'Programming Workshop',
    category: 'Workshop',
    date: 'Demo Date',
    venue: 'Computer Lab',
    audience: 'CSE Students',
    status: 'Upcoming',
  },
  {
    title: 'Annual Sports Meet',
    category: 'Sports',
    date: 'Demo Date',
    venue: 'College Ground',
    audience: 'All Students',
    status: 'Completed',
  },
];

export default function AdminEvents() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Events Management
              </h1>
              <p className="mt-2 text-slate-600">
                View and manage college events.
              </p>
            </div>

            <button
              type="button"
              disabled
              title="Event creation will be enabled in a later phase"
              className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-blue-300 px-5 py-3 font-semibold text-white"
            >
              <PlusCircle size={20} />
              Add New Event
            </button>
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-sm text-slate-500">Total Events</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">
                3
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-sm text-slate-500">Upcoming Events</p>
              <h2 className="mt-2 text-3xl font-bold text-blue-600">
                2
              </h2>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-sm text-slate-500">Completed Events</p>
              <h2 className="mt-2 text-3xl font-bold text-green-600">
                1
              </h2>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
              College Events
            </h2>

            <div className="space-y-4">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-slate-200 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {event.category}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        event.status === 'Upcoming'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} />
                      {event.date}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={17} />
                      {event.venue}
                    </p>

                    <p className="flex items-center gap-2">
                      <Users size={17} />
                      {event.audience}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Demonstration data only. Creating, editing and deleting
              events will be implemented in a later phase.
            </p>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}