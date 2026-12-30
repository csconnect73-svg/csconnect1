import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Menu,
  X,
  Home,
  Info,
  BookOpen,
  BookMarked,
  Building2,
  CalendarDays,
  Phone,
  LogIn,
  ShieldCheck,
} from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-950 text-yellow-400">
            <GraduationCap size={30} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide text-blue-950">
              CAMPUS CONNECT
            </h1>
            <p className="text-xs font-medium text-slate-500">
              Smt. L.V. Government Polytechnic, Hassan
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex">
          <Link to="/" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            Home
          </Link>

          <Link to="/about" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            About
          </Link>

          <Link to="/departments" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            Departments
          </Link>

          <Link to="/facilities" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            Facilities
          </Link>

          {/* Events.tsx Link */}
          <Link to="/events" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            Events & Gallery
          </Link>

          <Link to="/contact" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
            Contact
          </Link>
        </div>

        {/* Desktop Login Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/student-login"
            className="flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            <LogIn size={16} />
            Student Login
          </Link>

          <Link
            to="/admin-login"
            className="flex items-center gap-2 rounded-lg border border-blue-950 px-4 py-2.5 text-sm font-semibold text-blue-950 hover:bg-blue-50"
          >
            <ShieldCheck size={16} />
            Admin Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-blue-950 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2">

            <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <Home size={19} /> Home
            </Link>

            <Link to="/about" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <Info size={19} /> About
            </Link>

            <Link to="/departments" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <BookOpen size={19} /> Departments
            </Link>
            <Link
          to="/resources"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50"
>
          <BookMarked size={19} />
           Resources
         </Link>
            <Link to="/resources" className="text-sm font-semibold text-slate-700 hover:text-blue-800">
             Resources
             </Link>
             <Link
             to="/resources"
            onClick={() => setMenuOpen(false)}
           className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50"
>
          <BookMarked size={19} />
           Resources
           </Link>

            <Link to="/facilities" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <Building2 size={19} /> Facilities
            </Link>

            {/* Events.tsx Link */}
            <Link to="/events" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <CalendarDays size={19} /> Events & Gallery
            </Link>

            <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-blue-50">
              <Phone size={19} /> Contact
            </Link>

            <div className="my-2 border-t border-slate-200" />

            <Link to="/student-login" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white">
              <LogIn size={19} /> Student Login
            </Link>

            <Link to="/admin-login" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-lg border border-blue-950 px-4 py-3 font-semibold text-blue-950">
              <ShieldCheck size={19} /> Admin Login
            </Link>

          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar