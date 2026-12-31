import {
  Megaphone,
  Bell,
  Send,
  FileText,
  Users,
  CalendarDays,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AdminAnnouncements() {
  const announcements = [
    {
      title: 'Internal Examination Notice',
      description: 'Students are informed to prepare for upcoming internal examinations.',
      audience: 'All Students',
      priority: 'High',
      status: 'Published',
      date: 'Demo Date',
    },
    {
      title: 'Technical Workshop',
      description: 'A technical workshop will be conducted for CSE students.',
      audience: 'CSE Students',
      priority: 'Medium',
      status: 'Published',
      date: 'Demo Date',
    },
    {
      title: 'Assignment Submission',
      description: 'Students should submit their pending assignments.',
      audience: '2nd Year',
      priority: 'Low',
      status: 'Draft',
      date: 'Not Published',
    },
  ]

  const published = announcements.filter(
    (item) => item.status === 'Published'
  ).length

  const drafts = announcements.filter(
    (item) => item.status === 'Draft'
  ).length

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <Megaphone
          size={48}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          Announcement Management
        </h1>

        <p className="mt-4 text-blue-100">
          Create and manage important college announcements.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-10 grid gap-6 sm:grid-cols-3">

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Bell className="mb-3 text-blue-800" size={30} />
            <p className="text-sm text-slate-500">Total Announcements</p>
            <h2 className="mt-2 text-4xl font-bold text-blue-950">
              {announcements.length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <Send className="mb-3 text-green-600" size={30} />
            <p className="text-sm text-slate-500">Published</p>
            <h2 className="mt-2 text-4xl font-bold text-green-700">
              {published}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <FileText className="mb-3 text-amber-600" size={30} />
            <p className="text-sm text-slate-500">Drafts</p>
            <h2 className="mt-2 text-4xl font-bold text-amber-700">
              {drafts}
            </h2>
          </div>

        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-950">
            Announcement Records
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Demonstration announcement information.
          </p>
        </div>

        <div className="space-y-5">

          {announcements.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div className="max-w-3xl">
                  <h3 className="text-lg font-bold text-blue-950">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-2">
                      <Users size={17} />
                      {item.audience}
                    </span>

                    <span className="flex items-center gap-2">
                      <CalendarDays size={17} />
                      {item.date}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.priority === 'High'
                        ? 'bg-red-100 text-red-800'
                        : item.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {item.priority} Priority
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.status === 'Published'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Development Notice:</strong> These are sample announcements.
          Actual announcement creation, editing, publishing and audience
          targeting will be connected to the backend later.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default AdminAnnouncements