import {
  Bell,
  CalendarDays,
  BookOpen,
  AlertCircle,
  Megaphone,
  GraduationCap,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Announcements() {
  const announcements = [
    {
      title: 'College Academic Updates',
      category: 'Academic',
      date: 'Latest Update',
      priority: 'Important',
      description:
        'Important academic information and updates will be shared with students here.',
      icon: BookOpen,
    },
    {
      title: 'Examination Notifications',
      category: 'Examination',
      date: 'Latest Update',
      priority: 'High Priority',
      description:
        'Examination schedules, instructions and related notifications will appear here.',
      icon: GraduationCap,
    },
    {
      title: 'College Events and Activities',
      category: 'Events',
      date: 'Latest Update',
      priority: 'General',
      description:
        'Stay informed about college events, workshops and student activities.',
      icon: CalendarDays,
    },
    {
      title: 'Important Student Notices',
      category: 'General Notice',
      date: 'Latest Update',
      priority: 'Important',
      description:
        'General notices and important information for all students.',
      icon: Megaphone,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <Bell size={50} className="mx-auto mb-4 text-yellow-400" />

        <h1 className="text-4xl font-bold">
          Student Announcements
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Stay updated with important college notices,
          academic information and events.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12">

        <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-blue-800" size={25} />

            <div>
              <h2 className="font-bold text-blue-950">
                Notice Board
              </h2>

              <p className="mt-1 text-sm text-blue-800">
                This page currently displays sample announcements.
                Official notices will be published by college administrators.
              </p>
            </div>
          </div>
        </div>

        <h2 className="mb-6 text-2xl font-bold text-blue-950">
          Latest Announcements
        </h2>

        <div className="space-y-5">
          {announcements.map((announcement) => {
            const Icon = announcement.icon

            return (
              <div
                key={announcement.title}
                className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                    <Icon size={28} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                        {announcement.category}
                      </span>

                      <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                        {announcement.priority}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-blue-950">
                      {announcement.title}
                    </h3>

                    <p className="mt-2 leading-7 text-slate-600">
                      {announcement.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={16} />
                      {announcement.date}
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Announcements