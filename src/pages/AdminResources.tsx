import {
  BookOpen,
  FileText,
  Upload,
  Download,
  FolderOpen,
  GraduationCap,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AdminResources() {
  const resources = [
    {
      title: 'Study Materials',
      description: 'Upload subject-wise notes and study materials.',
      type: 'PDF Documents',
      icon: BookOpen,
      count: 'Sample collection',
    },
    {
      title: 'Previous Question Papers',
      description: 'Manage previous semester examination papers.',
      type: 'Question Papers',
      icon: FileText,
      count: 'Sample collection',
    },
    {
      title: 'Syllabus',
      description: 'Manage department and semester syllabus documents.',
      type: 'Syllabus Documents',
      icon: GraduationCap,
      count: 'Sample collection',
    },
    {
      title: 'Practical Lab Manuals',
      description: 'Manage practical records and laboratory manuals.',
      type: 'Lab Documents',
      icon: FolderOpen,
      count: 'Sample collection',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-r from-blue-950 to-blue-800 px-6 py-16 text-center text-white">
        <BookOpen
          size={48}
          className="mx-auto mb-4 text-yellow-400"
        />

        <h1 className="text-4xl font-bold">
          Academic Resources Management
        </h1>

        <p className="mt-4 text-blue-100">
          Organize and manage academic resources for students.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                Resource Library
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Manage educational documents and learning materials.
              </p>
            </div>

            <button
              type="button"
              disabled
              className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white opacity-70"
            >
              <Upload size={19} />
              Upload Resource
            </button>

          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          {resources.map((resource) => {
            const Icon = resource.icon

            return (
              <div
                key={resource.title}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">
                  <Icon size={29} className="text-blue-800" />
                </div>

                <h3 className="text-xl font-bold text-blue-950">
                  {resource.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {resource.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">

                  <span className="text-xs font-semibold text-slate-500">
                    {resource.type}
                  </span>

                  <span className="flex items-center gap-2 text-sm text-blue-800">
                    <Download size={17} />
                    {resource.count}
                  </span>

                </div>
              </div>
            )
          })}

        </div>

        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Development Notice:</strong> These resource categories
          are demonstration content. Secure PDF uploads, storage,
          downloads and department/semester targeting will be implemented
          during backend integration.
        </div>

      </main>

      <Footer />
    </div>
  )
}

export default AdminResources