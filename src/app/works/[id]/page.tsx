'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeftIcon, PencilIcon, DownloadIcon, ShareIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { Work } from '@/types'

interface WorkPageProps {
  params: {
    id: string
  }
}

export default function WorkPage({ params }: WorkPageProps) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [work, setWork] = useState<Work | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return

    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }

    fetchWork()
  }, [status, router, params.id])

  const fetchWork = async () => {
    try {
      const response = await fetch(`/api/works/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setWork(data)
      } else {
        toast.error('Error al cargar la obra')
        router.push('/dashboard')
      }
    } catch (error) {
      toast.error('Error al cargar la obra')
      router.push('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  const exportToPDF = async () => {
    try {
      const response = await fetch(`/api/works/${params.id}/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ format: 'pdf' }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${work?.title || 'obra'}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        toast.success('Obra exportada exitosamente')
      } else {
        toast.error('Error al exportar la obra')
      }
    } catch (error) {
      toast.error('Error al exportar la obra')
    }
  }

  const exportToTXT = async () => {
    try {
      const response = await fetch(`/api/works/${params.id}/export`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ format: 'txt' }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${work?.title || 'obra'}.txt`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        toast.success('Obra exportada exitosamente')
      } else {
        toast.error('Error al exportar la obra')
      }
    } catch (error) {
      toast.error('Error al exportar la obra')
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Obra no encontrada</h2>
          <Link href="/dashboard" className="btn-primary mt-4">
            Volver al Dashboard
          </Link>
        </div>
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
              <Link href="/dashboard" className="flex items-center text-gray-700 hover:text-primary-600">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Volver al Dashboard
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href={`/works/${work.id}/edit`}
                className="btn-secondary inline-flex items-center"
              >
                <PencilIcon className="h-5 w-5 mr-2" />
                Editar
              </Link>
              <div className="relative group">
                <button className="btn-primary inline-flex items-center">
                  <DownloadIcon className="h-5 w-5 mr-2" />
                  Exportar
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={exportToPDF}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Exportar como PDF
                  </button>
                  <button
                    onClick={exportToTXT}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Exportar como TXT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card">
          {/* Header */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {work.title}
                </h1>
                <p className="text-gray-600">
                  Género: <span className="font-semibold">{work.genre.name}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Última actualización: {new Date(work.updatedAt).toLocaleDateString('es-ES')}
                </p>
              </div>
              <span className={`px-3 py-1 text-sm rounded-full ${
                work.isPublished 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {work.isPublished ? 'Publicado' : 'Borrador'}
              </span>
            </div>
            
            {/* Género Info */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Estilo de Escritura</h3>
              <p className="text-blue-800 text-sm">{work.genre.style}</p>
            </div>
          </div>

          {/* Content */}
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap font-serif text-gray-700 leading-relaxed">
              {work.content}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-semibold">Palabras:</span> {work.content.split(/\s+/).length}
              </div>
              <div>
                <span className="font-semibold">Caracteres:</span> {work.content.length}
              </div>
              <div>
                <span className="font-semibold">Párrafos:</span> {work.content.split('\n\n').length}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}