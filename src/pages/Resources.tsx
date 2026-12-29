import {
  BookOpen,
  FileText,
  Download,
  ClipboardList,
  FlaskConical,
  GraduationCap,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Resources() {
  const resources = [
    {
      title: 'Study Materials',
      description: 'Subject-wise notes and learning materials for CSE students.',
      icon: BookOpen,
    },
    {
      title: 'Previous Question Papers',
      description: 'Previous semester examination question papers.',
      icon: FileText,
    },
    {
      title: 'Syllabus',
      description: 'Academic syllabus and semester-wise subject details.',
      icon: ClipboardList,
    },
    {
      title: 'Practical Lab Manuals',
      description: 'Programming exercises and practical laboratory manuals.',
      icon: FlaskConical,
    },
    {
      title: 'Reference Materials',
      description: 'Additional technical learning and reference documents.',
      icon: GraduationCap,
    },
    {
      title: 'Exam Preparation',
      description: 'Learning resources to support examination preparation.',
      icon: Download,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-linear-to-r from-blue-950 to-blue-800 px-6 py-20 text-center text-white">
        <BookOpen size={50} className="mx-auto mb-5 text-yellow-400" />
        <h1 className="text-4xl font-bold sm:text-5xl">
          Academic Resources
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Access study materials, notes, question papers and academic resources.
        </p>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-3 text-3xl font-bold text-blue-950">
          Learning Resources
        </h2>

        <p className="mb-10 text-slate-600">
          Explore academic resources for Computer Science and Engineering.
        </p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon

            return (
              <div
                key={resource.title}
                className="rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-blue-950">
                  {resource.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {resource.description}
                </p>

                <p className="mt-5 text-sm font-semibold text-blue-700">
                  Resources will be available soon
                </p>
              </div>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Resources