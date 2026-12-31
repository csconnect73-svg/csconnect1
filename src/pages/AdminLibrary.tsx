import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  BookOpen,
  Library,
  CheckCircle2,
  Clock,
} from 'lucide-react';

const books = [
  {
    id: 'BK001',
    title: 'Introduction to Programming',
    author: 'Dennis Ritchie',
    category: 'Computer Science',
    status: 'Available',
  },
  {
    id: 'BK002',
    title: 'Database Management Systems',
    author: 'Raghu Ramakrishnan',
    category: 'Computer Science',
    status: 'Issued',
  },
  {
    id: 'BK003',
    title: 'Engineering Mathematics',
    author: 'B. S. Grewal',
    category: 'Mathematics',
    status: 'Available',
  },
];

export default function AdminLibrary() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold text-amber-600">ADMINISTRATION</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Library Management
          </h1>

          <p className="mt-2 text-slate-600">
            Monitor library books and their availability.
          </p>

          <div className="mb-6 mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Library className="mb-3 text-blue-600" size={28} />
              <p className="text-sm text-slate-500">Total Books</p>
              <h2 className="text-2xl font-bold">3</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <CheckCircle2 className="mb-3 text-green-600" size={28} />
              <p className="text-sm text-slate-500">Available</p>
              <h2 className="text-2xl font-bold">2</h2>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <Clock className="mb-3 text-amber-600" size={28} />
              <p className="text-sm text-slate-500">Issued</p>
              <h2 className="text-2xl font-bold">1</h2>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-200 p-5">
              <BookOpen className="text-amber-600" size={25} />
              <h2 className="text-lg font-bold text-slate-900">
                Library Book Records
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600">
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
                    <tr
                      key={book.id}
                      className="border-t border-slate-200"
                    >
                      <td className="p-4 font-semibold">{book.id}</td>
                      <td className="p-4">{book.title}</td>
                      <td className="p-4">{book.author}</td>
                      <td className="p-4">{book.category}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            book.status === 'Available'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {book.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}