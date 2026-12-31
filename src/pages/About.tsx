import { Link } from 'react-router-dom'
import {
  GraduationCap,
  BookOpen,
  Users,
  Monitor,
  Building2,
  Target,
  Eye,
  ArrowLeft,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <GraduationCap size={55} className="mx-auto mb-5 text-yellow-400" />

          <h1 className="text-4xl font-bold sm:text-5xl">
            About Our College
          </h1>

          <p className="mt-5 text-lg text-blue-100">
            Smt. L.V. Government Polytechnic, Hassan
          </p>

          <p className="mt-3 text-sm text-blue-200">
            Empowering students through technical education and innovation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-5 text-3xl font-bold text-blue-950">
              Welcome to Our Institution
            </h2>

            <p className="leading-8 text-slate-600">
              Smt. L.V. Government Polytechnic, Hassan is the institution
              represented in this CAMPUS CONNECT platform. This digital
              platform is designed to improve communication, academic
              information sharing and college administration.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our goal is to provide students and staff with convenient
              access to academic resources, attendance information,
              announcements and important campus updates.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>

          <div className="rounded-2xl bg-blue-950 p-10 text-white shadow-xl">
            <Building2 size={55} className="mb-5 text-yellow-400" />

            <h3 className="text-2xl font-bold">
              CAMPUS CONNECT
            </h3>

            <p className="mt-4 leading-7 text-blue-100">
              One digital platform for students, lecturers, department
              heads and college administration.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-blue-950">
            Computer Science and Engineering
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border p-7 shadow-sm">
              <Monitor size={35} className="mb-4 text-blue-800" />
              <h3 className="text-xl font-bold">Technology</h3>
              <p className="mt-3 text-slate-600">
                Learning through computer technology, programming and
                practical technical education.
              </p>
            </div>

            <div className="rounded-xl border p-7 shadow-sm">
              <BookOpen size={35} className="mb-4 text-blue-800" />
              <h3 className="text-xl font-bold">Academics</h3>
              <p className="mt-3 text-slate-600">
                Academic resources, subject information and learning
                materials for students.
              </p>
            </div>

            <div className="rounded-xl border p-7 shadow-sm">
              <Users size={35} className="mb-4 text-blue-800" />
              <h3 className="text-xl font-bold">Student Development</h3>
              <p className="mt-3 text-slate-600">
                Supporting collaboration, communication and student
                development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2">
        <div className="rounded-xl bg-blue-50 p-8">
          <Target size={38} className="mb-4 text-blue-900" />
          <h2 className="text-2xl font-bold text-blue-950">
            Our Mission
          </h2>
          <p className="mt-4 leading-7 text-slate-700">
            To support accessible technical education and improve
            academic communication through effective digital tools.
          </p>
        </div>

        <div className="rounded-xl bg-yellow-50 p-8">
          <Eye size={38} className="mb-4 text-yellow-700" />
          <h2 className="text-2xl font-bold text-blue-950">
            Our Vision
          </h2>
          <p className="mt-4 leading-7 text-slate-700">
            To create a connected, student-friendly and digitally
            enabled campus environment.
          </p>
        </div>
      </section>

      <section className="bg-blue-950 px-6 py-12 text-center text-white">
        <h2 className="text-2xl font-bold">
          Learn, Connect and Grow
        </h2>
        <p className="mt-3 text-blue-200">
          CAMPUS CONNECT — Bringing our campus community together.
        </p>
      </section>

      <Footer />
    </div>
  )
}

export default About