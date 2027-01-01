import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Mail, Lock, ArrowLeft } from 'lucide-react'
import { setDemoSession } from '../auth'

export default function AdminLogin() {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDemoSession('admin')
    navigate('/admin-dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f6fa] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#142b4a]">
          <ArrowLeft size={17} /> Back to Home
        </Link>

        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#142b4a] text-[#e8bd61]">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-2xl font-bold text-[#142b4a]">
            Administration Login
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Authorized college staff access only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-gray-700">
              Official Email
            </label>
            <div className="flex items-center rounded-lg border border-gray-200 px-3 focus-within:border-[#142b4a]">
              <Mail size={19} className="text-gray-400" />
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="Enter official email"
                className="w-full bg-transparent px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center rounded-lg border border-gray-200 px-3 focus-within:border-[#142b4a]">
              <Lock size={19} className="text-gray-400" />
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="w-full bg-transparent px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={() => setMessage('Contact the Super Admin for account recovery.')}
              className="text-sm font-semibold text-[#b58a32] hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#142b4a] py-3 font-bold text-white transition hover:bg-[#203e65]"
          >
            Secure Administration Login
          </button>

          {message && (
            <p role="status" className="rounded-lg bg-blue-50 p-3 text-center text-sm text-blue-800">
              {message}
            </p>
          )}
        </form>

        <div className="my-6 border-t border-gray-100" />

        <p className="text-center text-xs leading-6 text-gray-500">
          This portal is restricted to authorized Super Admins,
          HODs and Lecturers.
        </p>

        <p className="mt-5 text-center text-xs text-gray-400">
          CAMPUS CONNECT | Administration Portal
        </p>
      </div>
    </div>
  )
}