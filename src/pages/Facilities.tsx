import {
  Monitor,
  BookOpen,
  Presentation,
  Wifi,
  Users,
  GraduationCap,
  Building2,
  Laptop,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Facilities() {
  const facilities = [
    {
      title: 'Computer Laboratories',
      description:
        'A learning environment for programming, computer applications and practical technical education.',
      icon: Monitor,
    },
    {
      title: 'Library and Learning Resources',
      description:
        'Academic books, reference materials and learning resources to support students.',
      icon: BookOpen,
    },
    {
      title: 'Classrooms',
      description:
        'Learning spaces designed to support teaching, discussion and academic activities.',
      icon: Presentation,
    },
    {
      title: 'Internet and Digital Learning',
      description:
        'Digital learning opportunities and online academic resources.',
      icon: Wifi,
    },
    {
      title: 'Student Support',
      description:
        'Academic communication, mentoring information and student assistance.',
      icon: Users,
    },
    {
      title: 'Technical Education',
      description:
        'Practical learning and technical skill development opportunities.',
      icon: Laptop,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <Building2 size={52} className="mx-auto mb-5 text-yellow-400" />

        <h1 className="text-4xl font-bold sm:text-5xl">
          College Facilities
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Supporting technical education, student development
          and academic excellence.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-blue-950">
            Learning and Campus Facilities
          </h2>

          <p className="mt-4 text-slate-600">
            Explore the different facility categories represented
            in our college information portal.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => {
            const Icon = facility.icon

            return (
              <div
                key={facility.title}
                className="rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-blue-950">
                  {facility.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {facility.description}
                </p>
              </div>
            )
          })}
        </div>

        <section className="mt-14 rounded-2xl bg-blue-950 p-10 text-center text-white">
          <GraduationCap
            size={45}
            className="mx-auto mb-4 text-yellow-400"
          />

          <h2 className="text-2xl font-bold">
            Better Learning Through Technology
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            CAMPUS CONNECT aims to bring academic information,
            student services and campus communication together
            in one convenient platform.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Facilities