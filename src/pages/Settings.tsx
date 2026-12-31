import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  ShieldCheck,
  LogOut,
  ChevronRight,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Settings() {
  const settingsItems = [
    {
      title: 'Account Information',
      description: 'Manage your student account details.',
      icon: User,
    },
    {
      title: 'Password and Security',
      description: 'Manage password and account security.',
      icon: Lock,
    },
    {
      title: 'Notification Preferences',
      description: 'Manage your notification preferences.',
      icon: Bell,
    },
    {
      title: 'Privacy and Security',
      description: 'Learn how your information is protected.',
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <SettingsIcon
          size={48}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          Student Settings
        </h1>

        <p className="mt-4 text-blue-100">
          Manage your account preferences and security.
        </p>
      </section>

      <main className="mx-auto max-w-4xl px-6 py-12">

        <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-bold text-blue-950">
            Account Settings
          </h2>

          <p className="text-sm text-slate-500">
            Choose a setting to manage your student account.
          </p>
        </div>

        <div className="space-y-4">
          {settingsItems.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="flex items-center justify-between gap-4 rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-50 p-3">
                    <Icon size={25} className="text-blue-800" />
                  </div>

                  <div>
                    <h3 className="font-bold text-blue-950">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ChevronRight className="shrink-0 text-slate-400" />
              </div>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-red-50 p-3">
              <LogOut size={25} className="text-red-600" />
            </div>

            <div>
              <h3 className="font-bold text-red-700">
                Logout
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Securely sign out of your student account.
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Logout functionality will be connected after authentication setup.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm text-blue-800">
          <strong>Note:</strong> These settings are currently a visual interface.
          Account changes and security controls will be implemented during
          backend integration.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default Settings