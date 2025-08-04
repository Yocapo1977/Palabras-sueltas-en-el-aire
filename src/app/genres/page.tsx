'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeftIcon, BookOpenIcon } from '@heroicons/react/24/outline'
import { Genre } from '@/types'

export default function GenresPage() {
  const [genres, setGenres] = useState<Genre[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchGenres()
  }, [])

  const fetchGenres = async () => {
    try {
      const response = await fetch('/api/genres')
      if (response.ok) {
        const data = await response.json()
        setGenres(data)
      } else {
        console.error('Error al cargar los géneros')
      }
    } catch (error) {
      console.error('Error al cargar los géneros')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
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
              <Link href="/" className="flex items-center text-gray-700 hover:text-primary-600">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Volver al Inicio
              </Link>
            </div>
            <div className="flex items-center">
              <BookOpenIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Géneros Literarios</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Géneros Literarios</h1>
          <p className="text-gray-600 mt-2">
            Explora los 20 géneros literarios disponibles con sus estilos de escritura específicos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {genres.map((genre) => (
            <div key={genre.id} className="card hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {genre.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {genre.description}
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-blue-900 mb-2">Estilo de Escritura</h4>
                <p className="text-blue-800 text-sm">
                  {genre.style}
                </p>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  ID: {genre.id}
                </span>
                <Link
                  href="/works/new"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Crear obra →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {genres.length === 0 && (
          <div className="text-center py-12">
            <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No hay géneros disponibles</h3>
            <p className="mt-1 text-sm text-gray-500">
              Los géneros literarios se cargarán automáticamente.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}