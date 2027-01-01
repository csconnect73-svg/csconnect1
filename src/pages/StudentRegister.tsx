import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, ArrowLeft, UserPlus } from 'lucide-react'

function StudentRegister() {
  const [message, setMessage] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.')
      return
    }

    setMessage(
      'Registration form completed. Account creation will be enabled after backend authentication is implemented.'
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
              <GraduationCap size={34} />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Student Registration
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              CAMPUS CONNECT — Smt. L.V. Government Polytechnic, Hassan
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-blue-900">
                <UserPlus size={20} />
                Personal Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="fullName"
                  type="text"
                  placeholder="Full Name"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                  name="registerNumber"
                  type="text"
                  placeholder="College Register Number"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                  name="age"
                  type="number"
                  placeholder="Age"
                  min="15"
                  max="100"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                  name="studentMobile"
                  type="tel"
                  placeholder="Student Mobile Number"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                  name="parentName"
                  type="text"
                  placeholder="Parent Name"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600 sm:col-span-2"
                />

                <input
                  name="parentMobile"
                  type="tel"
                  placeholder="Parent Mobile Number"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600 sm:col-span-2"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-bold text-blue-900">
                Academic Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  name="department"
                  required
                  defaultValue="CSE"
                  className="rounded-lg border bg-white p-3"
                >
                  <option value="CSE">Computer Science and Engineering</option>
                </select>

                <select
                  name="academicYear"
                  required
                  defaultValue=""
                  className="rounded-lg border bg-white p-3"
                >
                  <option value="" disabled>Select Academic Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                </select>

                <select
                  name="semester"
                  required
                  defaultValue=""
                  className="rounded-lg border bg-white p-3 sm:col-span-2"
                >
                  <option value="" disabled>Select Semester</option>
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                  <option value="3">Semester 3</option>
                  <option value="4">Semester 4</option>
                  <option value="5">Semester 5</option>
                  <option value="6">Semester 6</option>
                </select>
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-lg font-bold text-blue-900">
                Login Credentials
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Student Email Address"
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600 sm:col-span-2"
                />

                <input
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create Password"
                  minLength={8}
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm Password"
                  minLength={8}
                  required
                  className="rounded-lg border p-3 outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {message && (
              <div
                className="rounded-lg bg-blue-50 p-4 text-sm text-blue-900"
                role="status"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Submit Registration
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already registered?{' '}
            <Link
              to="/student-login"
              className="font-semibold text-blue-900 hover:underline"
            >
              Student Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default StudentRegister