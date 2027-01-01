import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Building2,
  CalendarDays,
  ClipboardCheck,
  Bell,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/home.css'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Student Portal',
    description: 'Access your academic information, attendance and learning resources.',
  },
  {
    icon: Users,
    title: 'Experienced Faculty',
    description: 'Learn and grow with dedicated teaching and support staff.',
  },
  {
    icon: BookOpen,
    title: 'Learning Resources',
    description: 'Find study materials, notes and academic resources in one place.',
  },
  {
    icon: Building2,
    title: 'Campus Information',
    description: 'Explore departments, facilities and activities across the college.',
  },
]

const quickLinks = [
  { icon: ClipboardCheck, title: 'Attendance', description: 'View attendance records' },
  { icon: Bell, title: 'Announcements', description: 'Get the latest updates' },
  { icon: CalendarDays, title: 'Academic Events', description: 'Explore college events' },
  { icon: BookOpen, title: 'Study Materials', description: 'Access learning resources' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fb]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div className="relative z-10">
              <span className="mb-6 inline-flex rounded-full border border-[#e8bd61]/50 bg-white/10 px-4 py-2 text-sm font-semibold text-[#f1cc79]">
                Welcome to Our Institution
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Connecting Education,
                <span className="block text-[#e8bd61]">
                  Empowering Futures.
                </span>
              </h1>

              <p className="mb-8 max-w-xl text-base leading-8 text-gray-200 md:text-lg">
                Welcome to CS CONNECT, the digital gateway of
                Smt. L.V. Government Polytechnic, Hassan.
                Explore academic information, campus updates and
                learning resources in one convenient place.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e8bd61] px-6 py-3 font-bold text-[#142b4a] transition hover:bg-[#f4d68e]"
                >
                  Explore Campus <ArrowRight size={18} />
                </a>

                <a
                  href="#departments"
                  className="rounded-lg border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-[#142b4a]"
                >
                  Our Departments
                </a>
              </div>
            </div>

            <div className="hero-illustration">
              <div className="hero-card">
                <GraduationCap size={76} className="text-[#e8bd61]" />
                <h2 className="mt-5 text-2xl font-bold text-white">
                  Learn. Innovate. Achieve.
                </h2>
                <p className="mt-3 text-gray-300">
                  Building knowledge and opportunities for tomorrow.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/10 p-4">
                    <Building2 className="mb-2 text-[#e8bd61]" />
                    <p className="font-semibold text-white">Our Campus</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4">
                    <BookOpen className="mb-2 text-[#e8bd61]" />
                    <p className="font-semibold text-white">Academics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 font-bold uppercase tracking-widest text-[#b58a32]">
              About Our Platform
            </p>
            <h2 className="mb-5 text-3xl font-bold text-[#142b4a] md:text-4xl">
              One Campus. One Connected Experience.
            </h2>
            <p className="leading-8 text-gray-600">
              CS CONNECT aims to bring students, faculty and
              administrators together through a centralized digital
              platform for academic information and campus communication.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf1f7] text-[#142b4a]">
                    <Icon size={28} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-[#142b4a]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Departments Section */}
        <section id="departments" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12 text-center">
              <p className="mb-3 font-bold uppercase tracking-widest text-[#b58a32]">
                Academic Excellence
              </p>
              <h2 className="text-3xl font-bold text-[#142b4a] md:text-4xl">
                Our Departments
              </h2>
              <p className="mt-4 text-gray-600">
                Explore the academic departments of our institution.
              </p>
            </div>

            <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-[#f7f8fb] p-8 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#142b4a] text-[#e8bd61]">
                <Building2 size={34} />
              </div>
              <h3 className="text-xl font-bold text-[#142b4a]">
                Computer Science and Engineering
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Discover computing, programming and technology through
                academic learning and practical experience.
              </p>
              <span className="mt-5 inline-block rounded-full bg-[#e8bd61]/20 px-4 py-2 text-sm font-semibold text-[#80601e]">
                CSE Department
              </span>
            </div>
          </div>
        </section>

        {/* Facilities Section */}
        <section id="facilities" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 font-bold uppercase tracking-widest text-[#b58a32]">
              Campus Services
            </p>
            <h2 className="text-3xl font-bold text-[#142b4a] md:text-4xl">
              Explore CAMPUS CONNECT
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <Icon size={30} className="mb-4 text-[#b58a32]" />
                  <h3 className="font-bold text-[#142b4a]">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-[#142b4a] py-16">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-3xl font-bold text-white">
              Stay Connected With Your Campus
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-300">
              CAMPUS CONNECT brings academic information and campus
              communication together in one place.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#e8bd61] px-6 py-3 font-bold text-[#142b4a] transition hover:bg-[#f4d68e]"
            >
              Contact Our College <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}