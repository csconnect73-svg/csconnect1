import {
  Library,
  BookOpen,
  Search,
  Clock,
  BookMarked,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function StudentLibrary() {
  const books = [
    {
      id: 1,
      title: 'Programming in C',
      author: 'E. Balagurusamy',
      category: 'Programming',
      status: 'Available',
    },
    {
      id: 2,
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      category: 'Database',
      status: 'Available',
    },
    {
      id: 3,
      title: 'Computer Networks',
      author: 'Andrew S. Tanenbaum',
      category: 'Networking',
      status: 'Issued',
    },
    {
      id: 4,
      title: 'Data Structures',
      author: 'Reema Thareja',
      category: 'Programming',
      status: 'Available',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <Library size={38} className="text-yellow-400" />
            <div>
              <h1 className="text-3xl font-bold">Student Library</h1>
              <p className="mt-2 text-blue-100">
                Explore books and library resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <BookOpen className="mb-3 text-blue-700" size={28} />
            <p className="text-sm text-slate-500">Total Books Listed</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {books.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <BookMarked className="mb-3 text-green-600" size={28} />
            <p className="text-sm text-slate-500">Available Books</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {books.filter((book) => book.status === 'Available').length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <Clock className="mb-3 text-amber-600" size={28} />
            <p className="text-sm text-slate-500">Issued Books</p>
            <h2 className="mt-2 text-2xl font-bold text-blue-950">
              {books.filter((book) => book.status === 'Issued').length}
            </h2>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-950">
            Library Book Collection
          </h2>
          <p className="mt-2 text-slate-600">
            Browse the available learning resources.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-blue-950 text-white">
                <tr>
                  <th className="p-4">Book ID</th>
                  <th className="p-4">Book Title</th>
                  <th className="p-4">Author</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="border-t">
                    <td className="p-4">{book.id}</td>
                    <td className="p-4 font-semibold text-blue-950">
                      {book.title}
                    </td>
                    <td className="p-4">{book.author}</td>
                    <td className="p-4">{book.category}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        book.status === 'Available'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {book.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Note: These are sample library records. Actual books and issue
          information will be connected to the database later.
        </p>

      </main>

      <Footer />
    </div>
  )
}

export default StudentLibrary