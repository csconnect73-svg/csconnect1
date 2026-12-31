import {
  User,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  Hash,
  Users,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentProfile() {
  const profileDetails = [
    { label: 'Full Name', value: 'Student Name', icon: User },
    { label: 'Register Number', value: 'Not Available', icon: Hash },
    { label: 'College Email', value: 'student@college.edu', icon: Mail },
    { label: 'Student Mobile', value: 'Not Available', icon: Phone },
    { label: 'Parent Name', value: 'Not Available', icon: Users },
    { label: 'Parent Mobile', value: 'Not Available', icon: Phone },
    { label: 'Department', value: 'Computer Science and Engineering', icon: GraduationCap },
    { label: 'Academic Year', value: 'Not Available', icon: BookOpen },
    { label: 'Semester', value: 'Not Available', icon: BookOpen },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <User size={50} className="mx-auto mb-4 text-yellow-400" />
        <h1 className="text-4xl font-bold">Student Profile</h1>
        <p className="mt-4 text-blue-100">
          View your personal and academic information.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-2xl border bg-white p-8 shadow-sm">

          <div className="mb-8 flex flex-col items-center border-b border-slate-200 pb-8">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-900">
              <User size={50} />
            </div>

            <h2 className="mt-4 text-2xl font-bold text-blue-950">
              Student Name
            </h2>

            <p className="mt-2 text-slate-500">
              Computer Science and Engineering
            </p>

            <span className="mt-3 rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-800">
              Student Profile
            </span>
          </div>

          <h3 className="mb-6 text-xl font-bold text-blue-950">
            Personal and Academic Details
          </h3>

          <div className="grid gap-6 sm:grid-cols-2">
            {profileDetails.map((detail) => {
              const Icon = detail.icon

              return (
                <div
                  key={detail.label}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="rounded-lg bg-blue-100 p-3 text-blue-900">
                    <Icon size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">
                      {detail.label}
                    </p>
                    <p className="mt-1 font-semibold text-blue-950">
                      {detail.value}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-8 rounded-lg bg-blue-50 p-4 text-sm text-blue-900">
            Your actual student information will be displayed here after
            account authentication and database integration.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default StudentProfile