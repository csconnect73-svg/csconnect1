import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  ClipboardList,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Mentor() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <GraduationCap
          size={48}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          My Faculty Mentor
        </h1>

        <p className="mt-4 text-blue-100">
          View your assigned faculty mentor information.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12">

        <div className="rounded-2xl border bg-white p-8 shadow-sm">

          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <UserRound size={48} className="text-blue-900" />
            </div>

            <h2 className="text-2xl font-bold text-blue-950">
              Faculty Mentor Name
            </h2>

            <p className="mt-2 text-slate-500">
              Demonstration Faculty Profile
            </p>

            <span className="mt-3 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              Computer Science and Engineering
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="rounded-xl bg-slate-50 p-5">
              <Mail className="mb-3 text-blue-800" size={25} />
              <p className="text-sm text-slate-500">Email Address</p>
              <p className="mt-1 font-semibold text-blue-950">
                mentor@college.edu
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <Phone className="mb-3 text-blue-800" size={25} />
              <p className="text-sm text-slate-500">Contact Number</p>
              <p className="mt-1 font-semibold text-blue-950">
                Not Available
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <Building2 className="mb-3 text-blue-800" size={25} />
              <p className="text-sm text-slate-500">Department</p>
              <p className="mt-1 font-semibold text-blue-950">
                Computer Science and Engineering
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <UserRound className="mb-3 text-blue-800" size={25} />
              <p className="text-sm text-slate-500">Designation</p>
              <p className="mt-1 font-semibold text-blue-950">
                Faculty Mentor
              </p>
            </div>

          </div>

        </div>

        <div className="mt-8 rounded-2xl border bg-white p-7 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <ClipboardList size={27} className="text-blue-800" />

            <h2 className="text-xl font-bold text-blue-950">
              Mentor Responsibilities
            </h2>
          </div>

          <ul className="space-y-3 text-slate-600">
            <li>• Guide students in academic activities.</li>
            <li>• Monitor student academic progress.</li>
            <li>• Support students with academic difficulties.</li>
            <li>• Provide guidance about attendance and examinations.</li>
            <li>• Communicate important student concerns.</li>
          </ul>
        </div>

        <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm text-blue-800">
          <strong>Note:</strong> This is a demonstration mentor profile.
          Official faculty information will appear after the mentor assignment
          system is connected.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Mentor