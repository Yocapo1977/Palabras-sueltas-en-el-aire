'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { ArrowRightIcon, BookOpenIcon, UserIcon, PlusIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <BookOpenIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Literary Works</span>
            </div>
            <div className="flex items-center space-x-4">
              {session ? (
                <>
                  <Link href="/dashboard" className="btn-primary">
                    Dashboard
                  </Link>
                  <Link href="/profile" className="flex items-center text-gray-700 hover:text-primary-600">
                    <UserIcon className="h-5 w-5 mr-1" />
                    {session.user?.name}
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="text-gray-700 hover:text-primary-600">
                    Iniciar Sesión
                  </Link>
                  <Link href="/auth/register" className="btn-primary">
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-6xl">
            Crea, Edita y
            <span className="text-primary-600"> Exporta</span>
            <br />
            tus Obras Literarias
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Una plataforma completa para escritores que quieren organizar, mejorar y compartir sus obras 
            a través de 20 géneros literarios diferentes con estilos de escritura específicos.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            {session ? (
              <Link href="/works/new" className="btn-primary inline-flex items-center">
                <PlusIcon className="h-5 w-5 mr-2" />
                Crear Nueva Obra
              </Link>
            ) : (
              <Link href="/auth/register" className="btn-primary inline-flex items-center">
                Comenzar Ahora
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            )}
            <Link href="/genres" className="btn-secondary">
              Explorar Géneros
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BookOpenIcon className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">20 Géneros Literarios</h3>
            <p className="text-gray-600">
              Desde novela hasta poesía, cada género tiene su estilo de escritura específico.
            </p>
          </div>
          <div className="card text-center">
            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <UserIcon className="h-6 w-6 text-secondary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sistema de Usuarios</h3>
            <p className="text-gray-600">
              Registro seguro y gestión personal de todas tus obras literarias.
            </p>
          </div>
          <div className="card text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ArrowRightIcon className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Exportación Fácil</h3>
            <p className="text-gray-600">
              Exporta tus obras en múltiples formatos para compartir o publicar.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}