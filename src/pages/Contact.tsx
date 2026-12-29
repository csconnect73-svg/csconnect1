import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Send,
  GraduationCap,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
  const [message, setMessage] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage(
      'Your enquiry form is ready. Message submission will be enabled after backend integration.'
    )
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <GraduationCap size={48} className="mx-auto mb-4 text-yellow-400" />
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-4 text-blue-100">
          We are here to help students, parents and visitors.
        </p>
      </section>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <section>
          <h2 className="mb-6 text-2xl font-bold text-blue-950">
            College Information
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
              <MapPin className="shrink-0 text-blue-800" size={26} />
              <div>
                <h3 className="font-bold">College</h3>
                <p className="mt-1 text-slate-600">
                  Smt. L.V. Government Polytechnic, Hassan, Karnataka, India.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
              <Phone className="shrink-0 text-blue-800" size={26} />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="mt-1 text-slate-600">
                  Please contact the college office for the official phone number.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
              <Mail className="shrink-0 text-blue-800" size={26} />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="mt-1 text-slate-600">
                  Please contact the college office for the official email address.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-blue-950 p-6 text-white">
            <h3 className="text-xl font-bold">Student Support</h3>
            <p className="mt-3 leading-7 text-blue-100">
              For login, registration, attendance and academic resource
              assistance, use the CAMPUS CONNECT student portal.
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
          <h2 className="mb-2 text-2xl font-bold text-blue-950">
            Send an Enquiry
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Fill in the form below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-700"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-700"
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-700"
            />

            <select
              name="subject"
              required
              defaultValue=""
              className="w-full rounded-lg border bg-white p-3"
            >
              <option value="" disabled>Select Enquiry Type</option>
              <option value="admission">Admission</option>
              <option value="academics">Academic Information</option>
              <option value="technical">Technical Support</option>
              <option value="other">Other</option>
            </select>

            <textarea
              name="message"
              placeholder="Write your message..."
              rows={5}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-700"
            />

            {message && (
              <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              <Send size={18} />
              Submit Enquiry
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Contact