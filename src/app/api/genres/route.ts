import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { LITERARY_GENRES } from '@/types'

// GET - Obtener todos los géneros
export async function GET(request: NextRequest) {
  try {
    const genres = await prisma.genre.findMany({
      orderBy: {
        name: 'asc'
      }
    })

    return NextResponse.json(genres)
  } catch (error) {
    console.error('Error obteniendo géneros:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST - Crear géneros (solo para inicialización)
export async function POST(request: NextRequest) {
  try {
    // Verificar si ya existen géneros
    const existingGenres = await prisma.genre.count()
    
    if (existingGenres > 0) {
      return NextResponse.json(
        { message: 'Los géneros ya han sido inicializados' },
        { status: 400 }
      )
    }

    // Crear los 20 géneros literarios
    const createdGenres = await prisma.genre.createMany({
      data: LITERARY_GENRES
    })

    return NextResponse.json(
      { message: `${createdGenres.count} géneros creados exitosamente` },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creando géneros:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}