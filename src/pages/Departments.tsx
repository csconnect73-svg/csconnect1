import { Link } from 'react-router-dom'
import {
  BookOpen,
  Code,
  GraduationCap,
  Users,
  ArrowRight,
  Building2,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Departments() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <Building2 size={48} className="mx-auto mb-4 text-yellow-400" />
        <h1 className="text-4xl font-bold">Academic Departments</h1>
        <p className="mt-4 text-blue-100">
          Explore departments and academic opportunities at our institution.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold text-blue-950">
          Our Departments
        </h2>

        <p className="mt-3 mb-10 text-slate-600">
          CAMPUS CONNECT is initially being developed for Computer Science
          and Engineering, with a structure designed for future expansion.
        </p>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {/* CSE Department */}
          <div className="rounded-2xl border border-blue-200 bg-white p-7 shadow-md">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
              <Code size={30} />
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
              Initial Department
            </span>

            <h3 className="mt-5 text-xl font-bold text-blue-950">
              Computer Science and Engineering
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              Academic resources, student information, attendance and
              announcements for the CSE department.
            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-2 font-semibold">
                <Users size={20} className="text-blue-800" />
                Academic Years
              </div>

              <ul className="ml-8 list-disc space-y-2">
                <li>1st Year</li>
                <li>2nd Year</li>
                <li>3rd Year</li>
              </ul>

              <div className="flex items-center gap-2 pt-2 font-semibold">
                <BookOpen size={20} className="text-blue-800" />
                Available Semesters
              </div>

              <div className="ml-7 flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6].map((semester) => (
                  <span
                    key={semester}
                    className="rounded-md bg-blue-100 px-3 py-1 font-medium text-blue-900"
                  >
                    Sem {semester}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-800 hover:text-blue-600"
            >
              Explore Platform <ArrowRight size={17} />
            </Link>
          </div>

          {/* Additional Departments */}
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-2xl border bg-white p-7 shadow-sm"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                <GraduationCap size={30} />
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                Coming Soon
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                Department Expansion {item}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Additional academic departments will be configured
                when the platform expands beyond CSE.
              </p>
            </div>
          ))}

        </div>

        <div className="mt-12 rounded-2xl bg-blue-950 p-8 text-center text-white">
          <h2 className="text-2xl font-bold">
            One Platform, Multiple Departments
          </h2>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-blue-100">
            Our system architecture will support department-specific
            students, lecturers, attendance, academic resources and
            announcements.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Departments