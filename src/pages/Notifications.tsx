import { useState } from 'react'
import {
  Bell,
  ClipboardCheck,
  CalendarDays,
  Megaphone,
  BookOpen,
  CheckCheck,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Notifications() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Attendance Reminder',
      message: 'Please maintain the required attendance percentage.',
      date: 'Recent',
      type: 'Attendance',
      icon: ClipboardCheck,
      read: false,
    },
    {
      id: 2,
      title: 'Examination Update',
      message: 'Check the examination announcements for academic updates.',
      date: 'Recent',
      type: 'Examination',
      icon: BookOpen,
      read: false,
    },
    {
      id: 3,
      title: 'New College Announcement',
      message: 'Please check the announcements page for important notices.',
      date: 'Recent',
      type: 'Announcement',
      icon: Megaphone,
      read: true,
    },
    {
      id: 4,
      title: 'College Events',
      message: 'Visit the Events and Gallery page to explore college activities.',
      date: 'Recent',
      type: 'Events',
      icon: CalendarDays,
      read: true,
    },
  ])

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    )
  }

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <Bell size={50} className="mx-auto mb-4 text-yellow-400" />

        <h1 className="text-4xl font-bold">
          Student Notifications
        </h1>

        <p className="mt-4 text-blue-100">
          Stay informed about important college updates.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-blue-950">
              Your Notifications
            </h2>

            <p className="mt-2 text-slate-600">
              You have {unreadCount} unread notifications.
            </p>
          </div>

          <button
            onClick={markAllRead}
            className="flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white hover:bg-blue-800"
          >
            <CheckCheck size={18} />
            Mark All as Read
          </button>
        </div>

        <div className="space-y-5">
          {notifications.map((notification) => {
            const Icon = notification.icon

            return (
              <div
                key={notification.id}
                className={`rounded-2xl border p-6 shadow-sm ${
                  notification.read
                    ? 'border-slate-200 bg-white'
                    : 'border-blue-200 bg-blue-50'
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-blue-900">
                    <Icon size={28} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold text-blue-950">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
                          Unread
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-slate-600">
                      {notification.message}
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                      {notification.type} • {notification.date}
                    </p>

                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="mt-4 text-sm font-semibold text-blue-700 hover:underline"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-8 rounded-xl bg-white p-5 text-sm text-slate-500">
          These are sample notifications. Real-time notifications
          will be connected to the backend in a later phase.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default Notifications