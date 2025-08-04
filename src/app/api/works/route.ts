import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - Obtener todas las obras del usuario
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    const works = await prisma.work.findMany({
      where: {
        userId: session.user.id
      },
      include: {
        genre: true
      },
      orderBy: {
        updatedAt: 'desc'
      }
    })

    return NextResponse.json(works)
  } catch (error) {
    console.error('Error obteniendo obras:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

// POST - Crear nueva obra
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    const { title, content, genreId } = await request.json()

    // Validaciones
    if (!title || !content || !genreId) {
      return NextResponse.json(
        { message: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    // Verificar que el género existe
    const genre = await prisma.genre.findUnique({
      where: { id: genreId }
    })

    if (!genre) {
      return NextResponse.json(
        { message: 'Género no válido' },
        { status: 400 }
      )
    }

    // Crear obra
    const work = await prisma.work.create({
      data: {
        title,
        content,
        genreId,
        userId: session.user.id,
      },
      include: {
        genre: true
      }
    })

    return NextResponse.json(work, { status: 201 })
  } catch (error) {
    console.error('Error creando obra:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}