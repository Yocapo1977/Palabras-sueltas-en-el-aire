'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeftIcon, SaveIcon, EyeIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import { Genre } from '@/types'

export default function NewWorkPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [genres, setGenres] = useState<Genre[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    genreId: ''
  })
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null)

  useEffect(() => {
    if (status === 'loading') return

    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }

    fetchGenres()
  }, [status, router])

  const fetchGenres = async () => {
    try {
      const response = await fetch('/api/genres')
      if (response.ok) {
        const data = await response.json()
        setGenres(data)
      } else {
        toast.error('Error al cargar los géneros')
      }
    } catch (error) {
      toast.error('Error al cargar los géneros')
    }
  }

  const handleGenreChange = (genreId: string) => {
    setFormData({ ...formData, genreId })
    const genre = genres.find(g => g.id === genreId)
    setSelectedGenre(genre || null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title || !formData.content || !formData.genreId) {
      toast.error('Por favor completa todos los campos')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/works', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const work = await response.json()
        toast.success('Obra creada exitosamente')
        router.push(`/works/${work.id}`)
      } else {
        const error = await response.json()
        toast.error(error.message || 'Error al crear la obra')
      }
    } catch (error) {
      toast.error('Error al crear la obra')
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading') {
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
              <Link href="/dashboard" className="flex items-center text-gray-700 hover:text-primary-600">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Volver al Dashboard
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <button
                type="submit"
                form="work-form"
                disabled={isLoading}
                className="btn-primary inline-flex items-center"
              >
                <SaveIcon className="h-5 w-5 mr-2" />
                {isLoading ? 'Guardando...' : 'Guardar Obra'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Nueva Obra</h1>
          <p className="text-gray-600 mt-2">
            Crea una nueva obra literaria
          </p>
        </div>

        <form id="work-form" onSubmit={handleSubmit} className="space-y-6">
          {/* Género */}
          <div>
            <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-2">
              Género Literario *
            </label>
            <select
              id="genre"
              value={formData.genreId}
              onChange={(e) => handleGenreChange(e.target.value)}
              className="input-field"
              required
            >
              <option value="">Selecciona un género</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
            {selectedGenre && (
              <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Estilo de escritura:</strong> {selectedGenre.style}
                </p>
              </div>
            )}
          </div>

          {/* Título */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Título *
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input-field"
              placeholder="Título de tu obra"
              required
            />
          </div>

          {/* Contenido */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Contenido *
            </label>
            <textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="editor-container w-full resize-none"
              placeholder="Escribe tu obra aquí..."
              rows={20}
              required
            />
          </div>
        </form>

        {/* Preview */}
        {formData.content && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <EyeIcon className="h-5 w-5 mr-2" />
              Vista Previa
            </h3>
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{formData.title}</h2>
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-serif text-gray-700">
                  {formData.content}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}