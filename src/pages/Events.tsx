import {
  CalendarDays,
  Trophy,
  Code,
  Users,
  Camera,
  Music,
  GraduationCap,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Events() {
  const events = [
    {
      title: 'Technical Workshops',
      category: 'Technical',
      description:
        'Workshops focused on programming, technology and practical skills.',
      icon: Code,
    },
    {
      title: 'Technical Seminars',
      category: 'Academic',
      description:
        'Knowledge-sharing sessions covering technical and academic topics.',
      icon: GraduationCap,
    },
    {
      title: 'Cultural Activities',
      category: 'Cultural',
      description:
        'Activities that encourage creativity, participation and teamwork.',
      icon: Music,
    },
    {
      title: 'Sports Activities',
      category: 'Sports',
      description:
        'Sports and fitness activities that encourage teamwork and healthy competition.',
      icon: Trophy,
    },
    {
      title: 'Student Activities',
      category: 'Student Life',
      description:
        'Student participation, clubs and collaborative activities.',
      icon: Users,
    },
    {
      title: 'College Celebrations',
      category: 'Events',
      description:
        'College celebrations and special campus occasions.',
      icon: CalendarDays,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <CalendarDays size={50} className="mx-auto mb-5 text-yellow-400" />

        <h1 className="text-4xl font-bold sm:text-5xl">
          Events and Gallery
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Discover activities, celebrations and student experiences
          through CAMPUS CONNECT.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-blue-950">
            College Activities
          </h2>

          <p className="mt-3 text-slate-600">
            Explore the different categories of activities that
            can be shared through the college portal.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const Icon = event.icon

            return (
              <div
                key={event.title}
                className="rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Icon size={30} />
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                  {event.category}
                </span>

                <h3 className="mt-5 text-xl font-bold text-blue-950">
                  {event.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {event.description}
                </p>
              </div>
            )
          })}
        </div>

        <section className="mt-16">
          <div className="mb-7 flex items-center gap-3">
            <Camera size={30} className="text-blue-900" />

            <h2 className="text-3xl font-bold text-blue-950">
              Photo Gallery
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="flex aspect-video flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50 p-6 text-center"
              >
                <Camera size={35} className="mb-3 text-blue-700" />

                <h3 className="font-semibold text-blue-950">
                  Gallery Image {item}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Event photos will appear here.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl bg-blue-950 p-10 text-center text-white">
          <GraduationCap
            size={45}
            className="mx-auto mb-4 text-yellow-400"
          />

          <h2 className="text-2xl font-bold">
            Every Activity Creates a Memory
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            CAMPUS CONNECT will provide a central place for
            sharing college events, announcements and student
            experiences.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Events