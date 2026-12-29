
import { GraduationCap } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0d1d33] px-5 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="flex items-center gap-3">
          <GraduationCap size={35} className="text-[#e8bd61]" />
          <div>
            <h2 className="font-bold tracking-wide">CAMPUS CONNECT</h2>
            <p className="text-sm text-gray-400">
              Smt. L.V. Government Polytechnic, Hassan
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} CAMPUS CONNECT. All rights reserved.
        </p>
      </div>
    </footer>
  )
}