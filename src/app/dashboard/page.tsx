'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  EyeIcon,
  BookOpenIcon,
  UserIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { Work } from '@/types'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [works, setWorks] = useState<Work[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return

    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }

    fetchWorks()
  }, [status, router])

  const fetchWorks = async () => {
    try {
      const response = await fetch('/api/works')
      if (response.ok) {
        const data = await response.json()
        setWorks(data)
      } else {
        toast.error('Error al cargar las obras')
      }
    } catch (error) {
      toast.error('Error al cargar las obras')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteWork = async (workId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar esta obra?')) {
      return
    }

    try {
      const response = await fetch(`/api/works/${workId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast.success('Obra eliminada exitosamente')
        fetchWorks()
      } else {
        toast.error('Error al eliminar la obra')
      }
    } catch (error) {
      toast.error('Error al eliminar la obra')
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <BookOpenIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Literary Works</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-primary-600">
                Inicio
              </Link>
              <Link href="/genres" className="text-gray-700 hover:text-primary-600">
                Géneros
              </Link>
              <div className="flex items-center text-gray-700">
                <UserIcon className="h-5 w-5 mr-1" />
                {session?.user?.name}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mis Obras</h1>
            <p className="text-gray-600 mt-2">
              Gestiona y edita tus obras literarias
            </p>
          </div>
          <Link href="/works/new" className="btn-primary inline-flex items-center">
            <PlusIcon className="h-5 w-5 mr-2" />
            Nueva Obra
          </Link>
        </div>

        {works.length === 0 ? (
          <div className="text-center py-12">
            <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No hay obras</h3>
            <p className="mt-1 text-sm text-gray-500">
              Comienza creando tu primera obra literaria.
            </p>
            <div className="mt-6">
              <Link href="/works/new" className="btn-primary inline-flex items-center">
                <PlusIcon className="h-5 w-5 mr-2" />
                Crear Primera Obra
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((work) => (
              <div key={work.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {work.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Género: {work.genre.name}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    work.isPublished 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {work.isPublished ? 'Publicado' : 'Borrador'}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {work.content.substring(0, 150)}...
                </p>
                
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>
                    {new Date(work.updatedAt).toLocaleDateString('es-ES')}
                  </span>
                  <div className="flex space-x-2">
                    <Link
                      href={`/works/${work.id}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/works/${work.id}/edit`}
                      className="text-gray-600 hover:text-gray-700"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => handleDeleteWork(work.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}